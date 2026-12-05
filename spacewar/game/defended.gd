extends Node3D

signal destroyed
var integrity := 100.0

func take_damage(amount: float) -> void:
	if integrity <= 0.0:
		return
	integrity = maxf(0.0, integrity - amount)
	if integrity <= 0.0:
		destroyed.emit()
