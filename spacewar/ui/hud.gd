extends CanvasLayer

signal start_requested
signal retry_requested
signal next_requested
signal pause_requested
signal resume_requested
signal menu_requested
signal settings_changed(volume: float, sensitivity: float)

const Display = preload("res://ui/instruments.gd")
const LIGHT := Color("#ecf5f5")
const TEAL := Color("#85ecda")
const SOFT := Color("#b1c8cf")
const DARK := Color("#102631")
const PANEL := Color("#192f3c")

var steer := Vector2.ZERO
var firing := false
var boosting := false
var volume := 0.8
var sensitivity := 1.0

var _root := Control.new()
var _stage := Control.new()
var _display := Display.new()
var _widgets := Control.new()
var _page := ""
var _return_page := "menu"
var _mission := ""
var _brief := ""
var _progress := ""
var _flight_title := ""
var _victory := false
var _finale := false
var _detail := ""
var _stick_id := -1
var _fire_id := -1
var _boost_id := -1
var _regular: Font = ThemeDB.fallback_font
var _headline := FontVariation.new()
var _mono := SystemFont.new()

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	layer = 8
	_headline.base_font = _regular
	_headline.variation_embolden = 0.6
	_headline.spacing_glyph = 1
	_mono.font_names = PackedStringArray(["Roboto Mono", "Menlo", "monospace"])
	for control in [_root, _stage, _display, _widgets]:
		control.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_root)
	_root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_root.add_child(_stage)
	_stage.add_child(_display)
	_stage.add_child(_widgets)
	_display.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_widgets.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_display.touch_mode = DisplayServer.is_touchscreen_available() or OS.get_name() == "Android"
	_root.resized.connect(_resize)
	_resize()

func _resize() -> void:
	var viewport_size := _root.size
	if viewport_size.x <= 1 or viewport_size.y <= 1:
		viewport_size = get_viewport().get_visible_rect().size
	var factor := maxf(0.2, minf(viewport_size.x / 960.0, viewport_size.y / 540.0))
	_stage.scale = Vector2.ONE * factor
	_stage.size = viewport_size / factor
	_rebuild()

func show_menu(mission_name: String, progress: String, brief: String = "") -> void:
	_mission = mission_name
	_brief = brief
	_progress = progress
	_show("menu")

func show_flight(title: String) -> void:
	_flight_title = title
	_display.mission = title
	_display.target = Vector2(-9999, -9999)
	_display.objective = ""
	_show("flight")

func update_flight(objective: String, shield: float, hull: float, speed: float, distance: float, target_screen: Vector2, defense: float) -> void:
	_display.objective = objective
	_display.shields = shield
	_display.hull = hull
	_display.speed = speed
	_display.distance = distance
	_display.defense = defense
	_display.target = target_screen / _stage.scale if target_screen != Vector2(-9999, -9999) else target_screen
	_display.stick = steer
	_display.shoot = firing
	_display.boost = boosting
	_display.queue_redraw()

func show_pause() -> void:
	_show("pause")

func show_result(won: bool, final_mission: bool, detail: String) -> void:
	_victory = won
	_finale = final_mission
	_detail = detail
	_show("result")

func set_settings(master_volume: float, turn_sensitivity: float) -> void:
	volume = clampf(master_volume, 0.0, 1.0)
	sensitivity = clampf(turn_sensitivity, 0.5, 2.0)

func _clear_controls() -> void:
	_stick_id = -1
	_fire_id = -1
	_boost_id = -1
	steer = Vector2.ZERO
	firing = false
	boosting = false
	_display.stick = Vector2.ZERO
	_display.shoot = false
	_display.boost = false

func _show(page: String) -> void:
	_page = page
	_clear_controls()
	_rebuild()

func _rebuild() -> void:
	if not is_node_ready() and not _widgets.is_inside_tree():
		return
	for child in _widgets.get_children():
		_widgets.remove_child(child)
		child.queue_free()
	_display.flying = _page == "flight"
	_display.queue_redraw()
	if _page.is_empty():
		return
	var y := (_stage.size.y - 540.0) * 0.5
	if _page == "flight":
		_button("Ⅱ", Rect2(_stage.size.x - 65, 17, 47, 47), pause_requested.emit)
		return
	_label("FLIGHT DECK" if _page == "menu" else "ORBITAL WAKE", Rect2(70, 23, 230, 28), 16, TEAL, _mono)
	match _page:
		"menu":
			_label("Orbital Wake", Rect2(38, y + 75, 460, 72), 57, LIGHT, _headline)
			_label(_progress, Rect2(42, y + 158, 430, 35), 16, TEAL, _mono, true)
			_label(_mission, Rect2(40, y + 202, 430, 45), 31, LIGHT, _headline, true)
			_label(_brief, Rect2(42, y + 249, 420, 48), 17, SOFT, _regular, true)
			_button("Launch mission   ›", Rect2(40, y + 307, 330, 52), start_requested.emit, true)
			_button("Flight controls", Rect2(40, y + 374, 160, 47), _subpage.bind("help"))
			_button("Settings", Rect2(210, y + 374, 160, 47), _subpage.bind("settings"))
			_button("Credits", Rect2(40, y + 436, 160, 44), _subpage.bind("credits"))
		"pause":
			_label("Flight paused", Rect2(40, y + 91, 440, 70), 48, LIGHT, _headline)
			_label(_flight_title, Rect2(42, y + 174, 432, 55), 21, SOFT, _regular, true)
			_button("Resume flight   ›", Rect2(40, y + 247, 330, 52), resume_requested.emit, true)
			_button("Flight controls", Rect2(40, y + 315, 160, 47), _subpage.bind("help"))
			_button("Settings", Rect2(210, y + 315, 160, 47), _subpage.bind("settings"))
			_button("Return to menu", Rect2(40, y + 377, 330, 47), menu_requested.emit)
		"result":
			var title := "Mission complete" if _victory else "Mission failed"
			if _victory and _finale:
				title = "Sector secured"
			_label(title, Rect2(40, y + 104, 475, 70), 43, LIGHT, _headline)
			_label(_flight_title, Rect2(42, y + 190, 425, 35), 19, TEAL, _mono)
			_label(_detail, Rect2(42, y + 233, 420, 100), 21, LIGHT, _regular, true)
			if _victory:
				var caption := "Finish campaign" if _finale else "Next mission   ›"
				_button(caption, Rect2(40, y + 347, 330, 52), next_requested.emit, true)
			else:
				_button("Retry checkpoint   ›", Rect2(40, y + 347, 330, 52), retry_requested.emit, true)
			_button("Return to menu", Rect2(40, y + 414, 330, 45), menu_requested.emit)
		"settings":
			_label("Settings", Rect2(40, y + 91, 430, 72), 49, LIGHT, _headline)
			_slider("Master volume", Rect2(42, y + 198, 346, 82), 0.0, 1.0, 0.05, volume, true)
			_slider("Steering sensitivity", Rect2(42, y + 300, 346, 82), 0.5, 2.0, 0.05, sensitivity, false)
			_button("Done", Rect2(40, y + 411, 330, 49), _back, true)
		"credits":
			_label("Credits", Rect2(40, y + 80, 430, 72), 49, LIGHT, _headline)
			var credits := RichTextLabel.new()
			credits.position = Vector2(42, y + 171)
			credits.size = Vector2(402, 175)
			credits.add_theme_font_size_override("normal_font_size", 16)
			credits.add_theme_color_override("default_color", LIGHT)
			credits.text = "Orbital Wake\nOriginal procedural spacecraft, environments, effects, and audio.\n\nBuilt with Godot Engine\n\n" + Engine.get_license_text()
			_widgets.add_child(credits)
			var license_link := LinkButton.new()
			license_link.text = "godotengine.org/license"
			license_link.uri = "https://godotengine.org/license/"
			license_link.position = Vector2(42, y + 350)
			license_link.size = Vector2(330, 47)
			license_link.add_theme_color_override("font_color", TEAL)
			_widgets.add_child(license_link)
			_button("Done", Rect2(40, y + 411, 330, 49), _back, true)
		"help":
			_label("Flight controls", Rect2(40, y + 80, 442, 74), 45, LIGHT, _headline)
			var hints := [
				["Steer", "Drag the left stick" if _display.touch_mode else "WASD, arrows or right-drag"],
				["Fire", "Hold FIRE" if _display.touch_mode else "Space or left click"],
				["Boost", "Hold BOOST" if _display.touch_mode else "Hold Shift"],
				["Pause", "Tap Ⅱ" if _display.touch_mode else "Press Esc"],
			]
			for index in hints.size():
				var top := y + 187 + index * 43
				_label(hints[index][0], Rect2(42, top, 80, 32), 16, TEAL, _mono)
				_label(hints[index][1], Rect2(137, top, 320, 32), 19)
			_button("Done", Rect2(40, y + 405, 330, 49), _back, true)

func _subpage(page: String) -> void:
	_return_page = _page
	_show(page)

func _back() -> void:
	_show(_return_page)

func _label(caption: String, bounds: Rect2, font_size: int, color := LIGHT, font: Font = null, wrap := false) -> Label:
	var label := Label.new()
	label.text = caption
	label.position = bounds.position
	label.size = bounds.size
	label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	if wrap:
		label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	label.add_theme_color_override("font_color", color)
	label.add_theme_font_override("font", font if font else _regular)
	label.add_theme_font_size_override("font_size", font_size)
	_widgets.add_child(label)
	return label

func _style(background: Color, border: Color) -> StyleBoxFlat:
	var box := StyleBoxFlat.new()
	box.bg_color = background
	box.border_color = border
	box.set_border_width_all(1)
	box.set_corner_radius_all(4)
	box.content_margin_left = 9
	box.content_margin_right = 9
	return box

func _button(caption: String, bounds: Rect2, callback: Callable, primary := false) -> void:
	var button := Button.new()
	button.text = caption
	button.position = bounds.position
	button.size = bounds.size
	button.add_theme_font_override("font", _headline if primary else _regular)
	button.add_theme_font_size_override("font_size", 19 if primary else 17)
	button.add_theme_stylebox_override("normal", _style(TEAL if primary else PANEL, TEAL if primary else Color("#46606c")))
	button.add_theme_stylebox_override("hover", _style(Color("#a8ffec") if primary else Color("#2c4a58"), TEAL))
	button.add_theme_stylebox_override("pressed", _style(Color("#72d8c9") if primary else Color("#3a5e6d"), TEAL))
	for key in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
		button.add_theme_color_override(key, DARK if primary else LIGHT)
	button.pressed.connect(callback)
	_widgets.add_child(button)

func _slider(caption: String, bounds: Rect2, low: float, high: float, step_size: float, value: float, is_volume: bool) -> void:
	_label(caption, Rect2(bounds.position, Vector2(255, 34)), 20)
	var value_label := _label(_format_setting(value, is_volume), Rect2(bounds.position + Vector2(272, 0), Vector2(82, 34)), 18, TEAL, _mono)
	var slider := HSlider.new()
	slider.position = bounds.position + Vector2(0, 35)
	slider.size = Vector2(bounds.size.x, 40)
	slider.min_value = low
	slider.max_value = high
	slider.step = step_size
	slider.value = value
	slider.value_changed.connect(func(amount: float) -> void:
		if is_volume:
			volume = amount
		else:
			sensitivity = amount
		value_label.text = _format_setting(amount, is_volume)
		settings_changed.emit(volume, sensitivity)
	)
	_widgets.add_child(slider)

func _format_setting(amount: float, is_volume: bool) -> String:
	return "%d%%" % roundi(amount * 100) if is_volume else "%.2f×" % amount

func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.keycode == KEY_ESCAPE and event.pressed and not event.echo:
		_handle_back()
		get_viewport().set_input_as_handled()
		return
	if _page != "flight":
		return
	if event is InputEventScreenTouch:
		_display.touch_mode = true
		var pos: Vector2 = event.position / _stage.scale
		if event.pressed:
			if _stick_id < 0 and pos.distance_to(_display.joystick()) <= 83:
				_stick_id = event.index
				_update_stick(pos)
			elif _fire_id < 0 and pos.distance_to(_display.fire_button()) <= 57:
				_fire_id = event.index
				firing = true
			elif _boost_id < 0 and pos.distance_to(_display.boost_button()) <= 48:
				_boost_id = event.index
				boosting = true
			else:
				return
		elif event.index == _stick_id:
			_stick_id = -1
			steer = Vector2.ZERO
		elif event.index == _fire_id:
			_fire_id = -1
			firing = false
		elif event.index == _boost_id:
			_boost_id = -1
			boosting = false
		else:
			return
		get_viewport().set_input_as_handled()
	elif event is InputEventScreenDrag and event.index == _stick_id:
		_update_stick(event.position / _stage.scale)
		get_viewport().set_input_as_handled()

func _update_stick(pos: Vector2) -> void:
	steer = ((pos - _display.joystick()) / 47.0).limit_length(1.0)

func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_GO_BACK_REQUEST:
		_handle_back()
	elif what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		_clear_controls()

func _handle_back() -> void:
	match _page:
		"flight": pause_requested.emit()
		"pause": resume_requested.emit()
		"settings", "help", "credits": _back()
		"result": menu_requested.emit()
