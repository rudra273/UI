extends Node3D

const Campaign = preload("res://game/campaign.gd")
const Sector = preload("res://world/sector.gd")
const ShipArt = preload("res://flight/ship_art.gd")
const Player = preload("res://flight/player.gd")
const Enemy = preload("res://flight/enemy.gd")
const Hud = preload("res://ui/hud.gd")
const Defended = preload("res://game/defended.gd")
var save_path := "user://campaign.cfg"

var hud: CanvasLayer
var sector: Node3D
var player: CharacterBody3D
var marker: Node3D
var defended: Node3D
var enemies: Array[Node3D] = []
var stage := 0
var mission := 0
var cleared := 0
var sensitivity := 1.0
var volume := 0.8
var mode := "menu"
var engaged := false
var escort_end := Vector3.ZERO
var menu_camera: Camera3D
var display_ship: Node3D
var preview_time := 0.0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_load_progress()
	hud = Hud.new()
	add_child(hud)
	hud.start_requested.connect(_start)
	hud.retry_requested.connect(_start)
	hud.next_requested.connect(_next)
	hud.pause_requested.connect(_pause)
	hud.resume_requested.connect(_resume)
	hud.menu_requested.connect(_menu)
	hud.settings_changed.connect(_settings)
	hud.set_settings(volume, sensitivity)
	_apply_volume()
	_menu()

func _mission() -> Dictionary:
	return Campaign.MISSIONS[mission]

func _steps() -> Array:
	return _mission().stages

func _load_progress() -> void:
	var save := ConfigFile.new()
	if save.load(save_path) != OK or save.get_value("profile", "version", 0) != 1:
		return
	cleared = clampi(int(save.get_value("profile", "cleared", 0)), 0, Campaign.MISSIONS.size())
	mission = clampi(int(save.get_value("profile", "mission", 0)), 0, mini(cleared, Campaign.MISSIONS.size()-1))
	stage = clampi(int(save.get_value("profile", "checkpoint", 0)), 0, _steps().size()-1)
	sensitivity = clampf(float(save.get_value("settings", "sensitivity", 1.0)), 0.5, 2.0)
	volume = clampf(float(save.get_value("settings", "volume", 0.8)), 0.0, 1.0)

func _save() -> void:
	var save := ConfigFile.new()
	save.set_value("profile", "version", 1)
	save.set_value("profile", "mission", mission)
	save.set_value("profile", "checkpoint", stage)
	save.set_value("profile", "cleared", cleared)
	save.set_value("settings", "volume", volume)
	save.set_value("settings", "sensitivity", sensitivity)
	var temporary := save_path + ".tmp"
	if save.save(temporary) != OK or DirAccess.rename_absolute(temporary, save_path) != OK:
		push_error("Could not persist campaign progress")

func _apply_volume() -> void:
	AudioServer.set_bus_volume_db(0, linear_to_db(maxf(0.0001, volume)))

func _settings(new_volume: float, new_sensitivity: float) -> void:
	volume = new_volume
	sensitivity = new_sensitivity
	_apply_volume()
	_save()

func _sector(index: int) -> void:
	if is_instance_valid(sector):
		remove_child(sector)
		sector.queue_free()
	enemies.clear()
	player = null
	marker = null
	defended = null
	sector = Sector.new()
	sector.process_mode = Node.PROCESS_MODE_PAUSABLE
	add_child(sector)
	sector.build(index)

func _menu() -> void:
	mode = "menu"
	get_tree().paused = false
	_sector(_mission().sector)
	menu_camera = Camera3D.new()
	sector.add_child(menu_camera)
	menu_camera.far = 16000
	menu_camera.position = Vector3(8, 6, 14)
	menu_camera.look_at(Vector3(0, 0, -160))
	menu_camera.current = true
	display_ship = ShipArt.build(false)
	sector.add_child(display_ship)
	display_ship.global_position = menu_camera.global_transform * Vector3(3.7, -0.35, -10.5)
	display_ship.rotation = Vector3(0.22, -0.70, -0.15)
	preview_time = 0.0
	var info := "%d / %d missions complete" % [cleared, Campaign.MISSIONS.size()]
	if stage > 0:
		info += "   ·   Checkpoint %d" % (stage + 1)
	hud.show_menu(_mission().name, info, _mission().brief)

func _process(delta: float) -> void:
	if mode == "menu" and is_instance_valid(display_ship):
		preview_time += delta
		display_ship.rotation.y = -0.70 + 0.19 * sin(preview_time * 0.35)
		display_ship.rotation.z = -0.15 + 0.055 * sin(preview_time * 0.55)

func _start() -> void:
	mode = "flight"
	get_tree().paused = false
	_sector(_mission().sector)
	player = Player.new()
	sector.add_child(player)
	player.shield_capacity = 100.0 + (15.0 if cleared >= 1 else 0.0) + (15.0 if cleared >= 3 else 0.0)
	if stage > 0:
		player.position = _steps()[stage - 1][1]
		player.look_at(_steps()[stage][1], Vector3.UP)
	player.reset_ship()
	player.destroyed.connect(_lost.bind("Your hull was breached. The last checkpoint is ready."))
	player.set_active(true)
	hud.show_flight(_mission().name)
	_prepare_stage()

func _prepare_stage() -> void:
	if is_instance_valid(marker):
		marker.queue_free()
	defended = null
	engaged = false
	var step: Array = _steps()[stage]
	var kind: String = step[0]
	marker = sector.make_marker("waypoint" if kind == "intercept" else kind, step[1])
	if kind in ["relay", "convoy"]:
		defended = Defended.new()
		marker.add_child(defended)
		defended.destroyed.connect(_lost.bind("The protected craft lost contact. Retry the approach."))
	if kind == "convoy":
		escort_end = marker.position + Vector3(-32, 15, -295)
	_save()

func _spawn_wave(count: int) -> void:
	engaged = true
	for i in count:
		var enemy := Enemy.new()
		sector.add_child(enemy)
		var side := 1.0 if i % 2 == 0 else -1.0
		enemy.position = marker.position + Vector3(side * (33 + i * 12), 14 - 18 * i, -84 - 12 * i)
		enemy.setup(player, defended if i == 0 else null)
		enemies.append(enemy)
		enemy.destroyed.connect(_enemy_destroyed.bind(enemy))

func _enemy_destroyed(enemy: Node3D) -> void:
	enemies.erase(enemy)

func _physics_process(delta: float) -> void:
	if mode != "flight":
		return
	player.steer = (hud.steer * sensitivity).limit_length(1)
	player.firing = hud.firing
	player.boosting = hud.boosting
	var step: Array = _steps()[stage]
	var kind: String = step[0]
	var distance := player.global_position.distance_to(marker.global_position)
	var target := marker.global_position
	var objective: String = step[2]
	if step.size() > 3:
		if not engaged and distance < 170.0:
			_spawn_wave(step[3])
		if engaged:
			if kind == "convoy":
				marker.position = marker.position.move_toward(escort_end, 16.0 * delta)
			if enemies.is_empty() and (kind != "convoy" or marker.position.is_equal_approx(escort_end)):
				_advance()
				return
			var nearest := INF
			for enemy in enemies:
				var range_to_ship := player.position.distance_squared_to(enemy.position)
				if range_to_ship < nearest:
					target = enemy.global_position
					nearest = range_to_ship
			if not enemies.is_empty():
				objective += "   ·   %d hostile%s" % [enemies.size(), "" if enemies.size() == 1 else "s"]
			distance = player.global_position.distance_to(target)
	elif distance < (38.0 if kind == "dock" else 30.0):
		_advance()
		return
	var camera := get_viewport().get_camera_3d()
	var screen := Vector2(-9999, -9999)
	if camera:
		if camera.is_position_behind(target):
			var local := camera.to_local(target)
			var direction := Vector2(local.x, -local.y)
			if direction.length_squared() < 0.01:
				direction = Vector2.RIGHT
			screen = get_viewport().get_visible_rect().size * 0.5 + direction.normalized() * 3000
		else:
			screen = camera.unproject_position(target)
	hud.update_flight(objective, 100.0 * player.shield / player.shield_capacity, player.hull, player.speed, distance, screen, defended.integrity if is_instance_valid(defended) else -1.0)

func _advance() -> void:
	if stage + 1 < _steps().size():
		stage += 1
		_prepare_stage()
		return
	var finished := mission
	var final := finished == Campaign.MISSIONS.size() - 1
	cleared = maxi(cleared, finished + 1)
	stage = 0
	mission = 0 if final else finished + 1
	mode = "ending" if final else "won"
	player.set_active(false)
	get_tree().paused = true
	_save()
	hud.show_result(true, final, Campaign.MISSIONS[finished].reward)

func _next() -> void:
	if mode == "ending":
		_menu()
	elif mode == "won":
		_start()

func _lost(detail: String) -> void:
	if mode != "flight":
		return
	mode = "lost"
	player.set_active(false)
	get_tree().paused = true
	hud.show_result(false, false, detail)

func _pause() -> void:
	if mode == "flight":
		mode = "paused"
		get_tree().paused = true
		hud.show_pause()

func _resume() -> void:
	if mode == "paused":
		mode = "flight"
		get_tree().paused = false
		hud.show_flight(_mission().name)

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		_pause()
