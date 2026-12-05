extends SceneTree

# Run after importing the project:
# godot --headless --fixed-fps 60 --script res://tests/campaign_smoke.gd
const Main := preload("res://game/main.gd")
const Campaign := preload("res://game/campaign.gd")
var game: Main
var save_path: String


func _initialize() -> void:
	var directory := OS.get_environment("TMPDIR")
	if directory.is_empty():
		directory = OS.get_environment("TEMP")
	if directory.is_empty():
		directory = "user://"
	save_path = directory.path_join("orbital-wake-smoke-%d-%d.cfg" % [OS.get_process_id(), Time.get_ticks_usec()])
	call_deferred("_run")


func _launch() -> void:
	game = Main.new()
	game.save_path = save_path
	root.add_child(game)


func _check(condition: bool, detail: String) -> bool:
	if not condition:
		push_error("Campaign regression: " + detail)
		_finish(1)
	return condition


func _finish(code: int) -> void:
	paused = false
	if is_instance_valid(game):
		game.free()
	for path in [save_path, save_path + ".tmp"]:
		if FileAccess.file_exists(path):
			DirAccess.remove_absolute(path)
	quit(code)


func _frames(count: int) -> void:
	for frame in count:
		await physics_frame


func _run() -> void:
	_launch()
	if not _check(game.mode == "menu" and game.cleared == 0, "fresh profile should show the first mission"):
		return
	game.hud.settings_changed.emit(0.35, 1.45)
	game.hud.start_requested.emit()
	await _frames(16)
	if not _check(game.mode == "flight" and game.player.position.z < -1.0, "ship should fly using actual physics ticks"):
		return
	game.hud.pause_requested.emit()
	var held := game.player.position
	await _frames(5)
	if not _check(paused and game.mode == "paused" and held == game.player.position, "pausing must freeze flight"):
		return
	game.hud.resume_requested.emit()
	await _frames(4)
	if not _check(not paused and held.distance_to(game.player.position) > 0.1, "resuming must restore flight"):
		return

	var first_gate := game.marker.position
	game.player.position = first_gate
	await _frames(3)
	if not _check(game.stage == 1 and FileAccess.file_exists(save_path), "reaching a gate should persist its checkpoint"):
		return
	game.free()
	_launch()
	if not _check(game.mode == "menu" and game.mission == 0 and game.stage == 1, "relaunch should restore the current checkpoint"):
		return
	if not _check(is_equal_approx(game.volume, 0.35) and is_equal_approx(game.sensitivity, 1.45), "settings should persist across launches"):
		return
	game.hud.start_requested.emit()
	if not _check(game.player.position.is_equal_approx(first_gate), "continuing should respawn at the previous gate"):
		return
	game.player.take_damage(250.0)
	if not _check(game.mode == "lost" and paused, "lethal hull damage should end an attempt"):
		return
	game.hud.retry_requested.emit()
	if not _check(game.stage == 1 and game.mode == "flight" and game.player.hull == 100.0, "retry must restore the ship at the checkpoint"):
		return

	game.player.position = game.marker.position
	await _frames(3)
	if not _check(is_instance_valid(game.defended), "reaching the relay stage should create a defendable target"):
		return
	game.defended.take_damage(120.0)
	if not _check(game.mode == "lost", "destruction of a protected relay should fail its mission"):
		return
	game.hud.retry_requested.emit()
	if not _check(game.stage == 2 and game.defended.integrity == 100.0, "retry should rebuild the defended relay"):
		return

	for index in Campaign.MISSIONS.size():
		if not await _finish_mission(index):
			return
		if index < Campaign.MISSIONS.size() - 1:
			game.hud.next_requested.emit()
	if not _check(game.mode == "ending" and game.cleared == 5 and paused, "final victory should show the campaign ending"):
		return
	game.hud.next_requested.emit()
	if not _check(game.mode == "menu" and not paused, "finishing the campaign should return to the menu"):
		return
	game.free()
	_launch()
	if not _check(game.cleared == 5 and game.stage == 0, "all five completions should survive a relaunch"):
		return
	print("PASS: physics, pause, settings, checkpoint relaunch, two failure paths, five missions, shield upgrades, and ending")
	_finish(0)


func _finish_mission(index: int) -> bool:
	var expected_capacity := 130.0 if index >= 3 else (115.0 if index >= 1 else 100.0)
	if not _check(game.mission == index and game.mode == "flight", "incorrect mission launch %d" % index):
		return false
	if not _check(game.player.shield_capacity == expected_capacity, "incorrect shield reward on mission %d" % index):
		return false
	var stages: Array = Campaign.MISSIONS[index].stages
	for step_index in range(game.stage, stages.size()):
		if not _check(game.stage == step_index, "incorrect objective index in mission %d" % index):
			return false
		var step: Array = stages[step_index]
		game.player.position = game.marker.position
		await _frames(3)
		if step.size() > 3:
			if not _check(game.engaged and game.enemies.size() == step[3], "encounter must launch its configured enemy wave"):
				return false
			for enemy in game.enemies.duplicate():
				enemy.take_damage(1000.0)
			if step[0] == "convoy":
				var start := game.marker.position
				await _frames(6)
				if not _check(game.stage == step_index and game.marker.position.distance_to(start) > 0, "freighter must travel after its enemies are cleared"):
					return false
				var budget := 1400
				while game.stage == step_index and budget > 0:
					await physics_frame
					budget -= 1
			await _frames(2)
		if step_index < stages.size() - 1 and not _check(game.stage == step_index + 1, "objective did not advance: %s" % step[2]):
			return false
	if not _check(game.cleared == index + 1 and game.mode in ["won", "ending"], "mission victory should register exactly once"):
		return false
	print("PASS: ", Campaign.MISSIONS[index].name)
	return true
