extends CharacterBody3D

signal destroyed

const Art = preload("res://flight/ship_art.gd")
const Fx = preload("res://flight/effects.gd")
enum FlightState { PATROL, APPROACH, ATTACK, EVADE, REGROUP }

var health := 66.0
var _player: Node3D
var _defended: Node3D
var _state := FlightState.PATROL
var _timer := 0.0
var _fire_delay := 1.4
var _evade_direction := Vector3.FORWARD
var _formation_offset := Vector3.ZERO
var _model: Node3D
var _sign := 1.0

func _ready() -> void:
	add_to_group("enemies")
	motion_mode = CharacterBody3D.MOTION_MODE_FLOATING
	var collider := CollisionShape3D.new()
	var shape := SphereShape3D.new()
	shape.radius = 2.35
	collider.shape = shape
	add_child(collider)
	_model = Art.build(true)
	_model.scale = Vector3.ONE * 1.25
	add_child(_model)

func setup(player: Node3D, defended: Node3D = null) -> void:
	_player = player
	_defended = defended
	_sign = 1.0 if get_index() % 2 == 0 else -1.0
	_formation_offset = Vector3(_sign * 22.0, 9.0 * sin(get_index() * 2.0), -8)
	_fire_delay = 1.0 + 0.25 * (get_index() % 4)
	var target := _target()
	if target and not global_position.is_equal_approx(target.global_position):
		var direction := global_position.direction_to(target.global_position)
		look_at(target.global_position, _safe_up(direction))
	_state = FlightState.APPROACH

func _target() -> Node3D:
	if is_instance_valid(_defended) and not _defended.is_queued_for_deletion():
		return _defended
	return _player if is_instance_valid(_player) else null

func _safe_up(direction: Vector3) -> Vector3:
	return Vector3.RIGHT if absf(direction.y) > 0.97 else Vector3.UP

func _physics_process(delta: float) -> void:
	if health <= 0 or not is_instance_valid(_player) or not _player.get("active"):
		return
	var target := _target()
	if not target:
		return
	var offset := target.global_position - global_position
	var distance := offset.length()
	var forward := -global_basis.z
	var desired := offset.normalized() if distance > 0.05 else forward
	var thrust := 45.0
	_timer = maxf(0.0, _timer - delta)
	_fire_delay = maxf(0.0, _fire_delay - delta)
	match _state:
		FlightState.PATROL:
			desired = (forward + global_basis.x * 0.2).normalized()
			if distance < 680.0:
				_state = FlightState.APPROACH
		FlightState.APPROACH:
			desired = (offset + _formation_offset).normalized()
			thrust = 68.0
			if distance < 195.0:
				_state = FlightState.ATTACK
			elif distance > 800.0 and _defended != null:
				_state = FlightState.PATROL
		FlightState.ATTACK:
			thrust = 28.0
			if _fire_delay <= 0 and distance < 215.0 and forward.dot(desired) > 0.89:
				_attack(target)
			if distance < 48.0:
				_start_evasion(desired)
			elif distance > 230.0:
				_state = FlightState.APPROACH
		FlightState.EVADE:
			desired = _evade_direction
			thrust = 59.0
			if _timer == 0:
				_state = FlightState.REGROUP
				_timer = 1.25
		FlightState.REGROUP:
			desired = (offset + _formation_offset * 3.0).normalized()
			if _timer == 0:
				_state = FlightState.APPROACH
	if desired.length_squared() < 0.001:
		desired = forward
	var turn := forward.angle_to(desired)
	var turn_axis := forward.cross(desired)
	if turn_axis.length_squared() < 0.00001:
		turn_axis = global_basis.y
	var heading := forward.rotated(turn_axis.normalized(), minf(turn, 1.75 * delta)).normalized()
	var bank := clampf(-desired.dot(global_basis.x) * 0.75, -0.75, 0.75)
	_model.rotation.z = lerp_angle(_model.rotation.z, bank, 1.0 - exp(-5.0 * delta))
	look_at(global_position + heading, _safe_up(heading))
	velocity = heading * thrust
	var contact := move_and_collide(velocity * delta)
	if contact:
		var normal := contact.get_normal()
		_evade_direction = (normal + global_basis.x * _sign * 0.4).normalized()
		_state = FlightState.EVADE
		_timer = 1.5
		move_and_collide(normal * delta * 9.0)

func _start_evasion(direction: Vector3) -> void:
	_evade_direction = (direction * 0.15 + global_basis.x * _sign + global_basis.y * 0.55).normalized()
	_state = FlightState.EVADE
	_timer = 1.8

func _attack(target: Node3D) -> void:
	_fire_delay = 1.55
	var origin := global_position - global_basis.z * 3.6
	var end := target.global_position
	var query := PhysicsRayQueryParameters3D.create(origin, end, 0xffffffff, [get_rid()])
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	var hits_target: bool = hit.is_empty() or hit.collider == target or target.is_ancestor_of(hit.collider)
	if not hit.is_empty():
		end = hit.position
	if hits_target and target.has_method("take_damage"):
		target.call("take_damage", 6.0)
	Fx.beam(get_parent(), origin, end, Color("ff825f"), 0.24)

func take_damage(amount: float) -> void:
	if health <= 0 or amount <= 0:
		return
	health = maxf(0, health - amount)
	if health == 0:
		remove_from_group("enemies")
		Fx.burst(get_parent(), global_position, Color("ffab5e"), 8.0)
		queue_free()
		destroyed.emit()
