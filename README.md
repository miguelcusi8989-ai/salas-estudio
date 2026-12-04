# Salas de estudio · Prototipo HCI

Prototipo de 3 pantallas para reservar una sala de estudio en el colegio/universidad.

## Usuario, tarea y dificultades
- **Usuario:** estudiante que necesita un lugar tranquilo para estudiar en grupo.
- **Tarea:** elegir una sala disponible y reservarla en una hora concreta.
- **Dificultades:** no saber qué salas están libres, equivocarse en el formulario, no estar seguro de que la reserva quedó hecha.

## Pantallas
1. **Elegir sala:** lista con estado (Disponible / Ocupada).
2. **Tus datos:** nombre, hora y número de personas con validación.
3. **Confirmación:** resumen de la reserva y opción de cancelar.

## Principios de HCI aplicados
1. **Visibilidad del estado del sistema:** la barra de progreso (Elegir sala → Tus datos → Listo) y las etiquetas "Disponible/Ocupada" muestran siempre dónde está el usuario y qué puede hacer.
2. **Prevención y manejo de errores:** las salas ocupadas están deshabilitadas, la hora se elige de una lista y el máximo de personas depende de la sala. Si hay un error, aparece un mensaje claro bajo el campo.
3. **Control del usuario y retroalimentación:** el botón "Cambiar sala" permite volver atrás, la pantalla final confirma la reserva y se puede cancelar.

## Mejora realizada
Observación recibida: *"No se entendía por qué no podía tocar la sala Verde"*.
Corrección: se añadió la etiqueta visible "Ocupada" y el estilo gris en las salas no disponibles (commit: `Mejora: mostrar estado Ocupada en salas no disponibles`).
> Cambia esto por la observación real que te den.

## Cómo publicarlo
GitHub > Settings > Pages > Branch: `main` / carpeta `/ (root)`.
