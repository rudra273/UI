extends RefCounted

static var beam_mesh: BoxMesh
static var pulse_mesh: SphereMesh
static var colors: Dictionary = {}
static var sounds: Dictionary = {}

static func _material(tint: Color) -> StandardMaterial3D:
	if not colors.has(tint):
		var mat := StandardMaterial3D.new()
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		mat.albedo_color = tint
		colors[tint] = mat
	return colors[tint]

static func beam(container: Node, origin: Vector3, end: Vector3, tint: Color, width := 0.15) -> void:
	var length := origin.distance_to(end)
	if length < 0.05:
		return
	if not beam_mesh:
		beam_mesh = BoxMesh.new()
	var tracer := MeshInstance3D.new()
	tracer.mesh = beam_mesh
	tracer.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	tracer.material_override = _material(tint)
	container.add_child(tracer)
	tracer.global_position = origin.lerp(end, 0.5)
	var direction := (end - origin).normalized()
	tracer.look_at(end, Vector3.RIGHT if absf(direction.y) > 0.98 else Vector3.UP)
	tracer.scale = Vector3(width, width, length)
	var fade := tracer.create_tween()
	fade.tween_property(tracer, "scale", Vector3(0.01, 0.01, length), 0.09)
	fade.tween_callback(tracer.queue_free)

static func burst(container: Node, at: Vector3, tint: Color, size: float) -> void:
	if not pulse_mesh:
		pulse_mesh = SphereMesh.new()
		pulse_mesh.radial_segments = 8
		pulse_mesh.rings = 3
	var pulse := MeshInstance3D.new()
	pulse.mesh = pulse_mesh
	pulse.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	pulse.material_override = _material(tint)
	container.add_child(pulse)
	pulse.global_position = at
	pulse.scale = Vector3.ONE * 0.2
	var flash := pulse.create_tween()
	flash.tween_property(pulse, "scale", Vector3.ONE * size, 0.08)
	flash.tween_property(pulse, "scale", Vector3.ONE * 0.02, 0.15)
	flash.tween_callback(pulse.queue_free)

static func sound(kind: String) -> AudioStreamWAV:
	if sounds.has(kind):
		return sounds[kind]
	var shot := kind == "shot"
	var duration := 0.13 if shot else 0.27
	var rate := 22050
	var frames := int(rate * duration)
	var bytes := PackedByteArray()
	bytes.resize(frames * 2)
	var phase := 0.0
	for i in frames:
		var t := float(i) / frames
		var pitch := lerpf(820.0, 140.0, sqrt(t)) if shot else lerpf(166.0, 53.0, t)
		phase += TAU * pitch / rate
		var wave := sin(phase) + 0.18 * sin(phase * (2.0 if shot else 3.73))
		var envelope := minf(t * 65.0, 1.0) * pow(1.0 - t, 2)
		bytes.encode_s16(i * 2, int(15500.0 * wave * envelope))
	var audio := AudioStreamWAV.new()
	audio.format = AudioStreamWAV.FORMAT_16_BITS
	audio.mix_rate = rate
	audio.data = bytes
	sounds[kind] = audio
	return audio
