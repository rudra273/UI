extends CharacterBody3D

signal destroyed

const Art = preload("res://flight/ship_art.gd")
const Fx = preload("res://flight/effects.gd")
const RANGE := 400.0
const CRUISE := 42.0
const BOOST := 100.0

var steer := Vector2.ZERO
var firing := false
var boosting := false
var shield_capacity := 100.0
var shield := 100.0
var hull := 100.0
var speed := 0.0
var active := false
var _turn := Vector2.ZERO
var _mouse_stick := Vector2.ZERO
var _mouse_anchor := Vector2.ZERO
var _mouse_held := false
var _pitch := 0.0
var _yaw := 0.0
var _shot_delay := 0.0
var _impact_delay := 0.0
var _regen_delay := 0.0
var _left_barrel := false
var _camera := Camera3D.new()
var _model: Node3D
var _weapon_sound := AudioStreamPlayer.new()
var _impact_sound := AudioStreamPlayer.new()

func _ready() -> void:
	add_to_group("player")
	motion_mode = CharacterBody3D.MOTION_MODE_FLOATING
	var collider := CollisionShape3D.new()
	var shape := SphereShape3D.new()
	shape.radius = 1.4
	collider.shape = shape
	add_child(collider)
	_model = Art.build(false)
	add_child(_model)
	add_child(_camera)
	_camera.top_level = true
	_camera.near = 0.4
	_camera.far = 16000.0
	_camera.fov = 66.0
	_camera.current = true
	_weapon_sound.stream = Fx.sound("shot")
	_weapon_sound.volume_db = -10.0
	_weapon_sound.max_polyphony = 2
	_impact_sound.stream = Fx.sound("impact")
	_impact_sound.volume_db = -8.0
	add_child(_weapon_sound)
	add_child(_impact_sound)
	_update_camera(1.0)

func reset_ship() -> void:
	shield = shield_capacity
	hull = 100.0
	speed = 0.0
	velocity = Vector3.ZERO
	_shot_delay = 0.0
	_regen_delay = 0.0
	_impact_delay = 0.0
	_turn = Vector2.ZERO
	clear_input()
	_sync_heading()
	if is_instance_valid(_model):
		_model.rotation = Vector3.ZERO
		_model.visible = true
		_update_camera(1.0)

func _sync_heading() -> void:
	var forward := -global_basis.z.normalized()
	_yaw = atan2(-forward.x, -forward.z)
	_pitch = asin(clampf(forward.y, -1, 1))

func clear_input() -> void:
	steer = Vector2.ZERO
	firing = false
	boosting = false
	_mouse_held = false
	_mouse_stick = Vector2.ZERO

func set_active(value: bool) -> void:
	active = value
	clear_input()
	if value:
		_sync_heading()
		_update_camera(1.0)
	else:
		velocity = Vector3.ZERO

func _unhandled_input(event: InputEvent) -> void:
	if not active or DisplayServer.is_touchscreen_available():
		return
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_RIGHT:
		_mouse_held = event.pressed
		_mouse_anchor = event.position
		_mouse_stick = Vector2.ZERO
	elif event is InputEventMouseMotion and _mouse_held:
		_mouse_stick = ((event.position - _mouse_anchor) / 90.0).limit_length()

func _physics_process(delta: float) -> void:
	if not active or hull <= 0:
		return
	var keyboard := Vector2(
		float(Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT)) - float(Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT)),
		float(Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN)) - float(Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP)))
	var input := (steer + keyboard + _mouse_stick).limit_length(1.5)
	_turn = _turn.lerp(input, 1.0 - exp(-9.0 * delta))
	_yaw -= _turn.x * 1.85 * delta
	_pitch = clampf(_pitch - _turn.y * 1.55 * delta, -1.52, 1.52)
	basis = Basis(Vector3.UP, _yaw) * Basis(Vector3.RIGHT, _pitch)
	_model.rotation.z = lerp_angle(_model.rotation.z, -_turn.x * 0.68, 1.0 - exp(-6.5 * delta))
	var boost := boosting or Input.is_key_pressed(KEY_SHIFT)
	var desired := BOOST if boost else CRUISE
	if Input.is_key_pressed(KEY_C):
		desired = 8.0
	speed = move_toward(speed, desired, delta * 56.0)
	velocity = -global_basis.z * speed
	var collision := move_and_collide(velocity * delta)
	if collision:
		var tangent := velocity.slide(collision.get_normal())
		move_and_collide((tangent + collision.get_normal() * 7.0) * delta)
		if _impact_delay <= 0:
			take_damage(clampf(speed * 0.3, 5, 25))
			_impact_delay = 0.9
		speed = minf(speed, CRUISE * 0.5)
	_impact_delay = maxf(0, _impact_delay - delta)
	_regen_delay = maxf(0, _regen_delay - delta)
	if _regen_delay == 0 and hull > 0:
		shield = minf(shield_capacity, shield + delta * 9.0)
	_shot_delay = maxf(0, _shot_delay - delta)
	var mouse_fire := not DisplayServer.is_touchscreen_available() and Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	if active and _shot_delay <= 0 and (firing or mouse_fire or Input.is_key_pressed(KEY_SPACE)):
		_fire()
	_update_camera(1.0 - exp(-11.0 * delta))
	_camera.fov = lerpf(_camera.fov, 76.0 if boost else 66.0, 1.0 - exp(-4.0 * delta))

func _update_camera(weight: float) -> void:
	var desired := global_transform * Vector3(0, 3.5, 10.5)
	_camera.global_position = _camera.global_position.lerp(desired, weight)
	_camera.look_at(global_position - global_basis.z * 75.0 + global_basis.y * 1.2, global_basis.y)

func _fire() -> void:
	_shot_delay = 0.20
	_left_barrel = not _left_barrel
	var origin := global_transform * Vector3(-1.35 if _left_barrel else 1.35, 0.05, -2.5)
	var forward := -global_basis.z
	var end := origin + forward * RANGE
	var best_score := cos(deg_to_rad(7.5))
	for item in get_tree().get_nodes_in_group("enemies"):
		var enemy := item as Node3D
		if not enemy or enemy.is_queued_for_deletion():
			continue
		var offset := enemy.global_position - origin
		var distance := offset.length()
		if distance < 0.01 or distance > RANGE:
			continue
		var score := forward.dot(offset / distance)
		if score > best_score:
			best_score = score
			end = origin + offset.normalized() * RANGE
	var query := PhysicsRayQueryParameters3D.create(origin, end, 0xffffffff, [get_rid()])
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	if not hit.is_empty():
		end = hit.position
		if hit.collider.is_in_group("enemies"):
			hit.collider.take_damage(22.0)
		Fx.burst(get_parent(), end, Color("f8e1a1"), 1.3)
	Fx.beam(get_parent(), origin, end, Color("83f4ff"))
	_weapon_sound.play()

func take_damage(amount: float) -> void:
	if not active or hull <= 0 or amount <= 0:
		return
	var absorbed := minf(shield, amount)
	shield -= absorbed
	hull = maxf(0.0, hull - (amount - absorbed))
	_regen_delay = 4.5
	_impact_sound.play()
	if hull == 0:
		Fx.burst(get_parent(), global_position, Color("ffb56e"), 8.0)
		_model.visible = false
		set_active(false)
		destroyed.emit()
