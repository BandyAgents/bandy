[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · **Español** · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# En la era de los agentes, basta con Bandy.

**Funciona en tu equipo, sin iniciar sesión y gratis para siempre. Usa tu suscripción de IA habitual. Bandy no cobra comisiones.**

**[▶ Ver la demo (1 min 46 s, subtítulos en español)](https://www.bandyagents.com/demo/es.html)**<br>
[Sitio web](https://www.bandyagents.com/?lang=es-ES) · [Descargar la beta](#descarga) · [Debates](https://github.com/BandyAgents/bandy/discussions) · [Informar de un problema](https://github.com/BandyAgents/bandy/issues/new/choose)

Reúne a más de 20 agentes de programación, como Codex, Claude Code y Antigravity, en un chat de proyecto. Pega una captura y pide a un agente compatible con imágenes que detecte el problema.

[Compatible con más de 20 agentes de programación](https://www.bandyagents.com/?lang=es-ES#agents)

<br>

## Funciones

### 01 Importar proyectos

<img align="right" src="./assets/chapter-import.png" width="120" alt="Un clic crea un chat para cada proyecto local." />

**Un clic crea un chat para cada proyecto local.**

Bandy busca proyectos en el historial local de las herramientas compatibles y selecciona todos los que puede importar. Revisa la selección e impórtalos juntos. Cada proyecto tendrá su propio chat.

Elige los agentes de cada grupo e inicia un nuevo hilo para cada tarea. También puedes abrir un proyecto directamente desde una carpeta local.

### 02 Revisar y corregir

<img align="right" src="./assets/chapter-review.png" width="120" alt="Las correcciones vuelven a revisión automáticamente." />

**Las correcciones vuelven a revisión automáticamente.**

¿Por qué un cupón convirtió un pedido de ¥100 en una factura de ¥110? Da acceso de solo lectura a Antigravity para revisar el código y asigna las correcciones a Codex. Trabajan en **un único Worktree aislado de Git compartido**.

Antigravity detecta que falta un límite inferior en la tasa de descuento. Codex fija el mínimo en cero y añade una prueba de regresión. Pasan las ocho pruebas. Bandy devuelve la corrección a Antigravity para revisarla. Compruebas el Diff y fusionas el parche. El pedido se queda en ¥100.

### 03 Comparar en paralelo

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Un prompt. Dos soluciones." />

**Un prompt. Dos soluciones.**

Menciona a `@Codex` y `@Antigravity` en un mismo mensaje. Cada agente recibe **su propio árbol de trabajo de Git**. Así ambos pueden editar el mismo archivo en paralelo.

En el ejemplo del cupón, ambas versiones pasan sus propias pruebas. Prueba un descuento de −10 % sobre el mismo pedido de ¥100. Una versión cobra ¥100 y la otra ¥110. Selecciona **Ver Diff** en cada propuesta para ver el motivo y luego **Adoptar solución** para fusionar tu elección.

### 04 Comentarios por línea

<img align="right" src="./assets/chapter-inline.png" width="120" alt="Fija un comentario. Recibe la corrección." />

**Fija un comentario. Recibe la corrección.**

Deja una nota en la línea que quieres cambiar. Bandy envía el nombre del archivo, el número de línea y el Diff circundante al agente que escribió el código.

Pide a Codex acortar el tiempo de espera predeterminado de 30 a 10 segundos y probar el momento exacto en que caduca un cupón. Tras aceptar el parche, puedes limpiar los Worktrees temporales. Una vista previa de reversión muestra qué archivos pueden restaurarse y qué ediciones locales están protegidas.

### 05 Aprobar y delegar

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="Tú apruebas los planes y traspasos." />

**Tú apruebas los planes y traspasos.**

Pide a Codex un plan para mejorar la página de estado y vuelve al proyecto de pagos. Pulsa `⌘I` en macOS o `Ctrl+I` en Windows para saltar a una decisión pendiente en cualquier proyecto.

La bandeja de entrada también reúne sugerencias de traspaso. Confirma un traspaso de solo lectura a Antigravity para que revise descuentos negativos y caducidad de cupones en el código actualizado de pagos.

<br>

## Descarga

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Wave 5 · Solo para pruebas**

Envía una captura de pantalla o un diseño a un agente que admita imágenes. Adjunta hasta cinco por mensaje, previsualízalas antes de enviarlas y ábrelas a tamaño completo después. También hemos mejorado la lectura de respuestas largas y el ciclo de revisión y corrección.

Las dos versiones para Mac están firmadas con Developer ID y cuentan con la notarización de Apple. El EXE de Windows no está firmado y puede activar SmartScreen. Aún no se han probado en equipos Mac con Intel ni en Windows. Si el sistema bloquea la instalación, detente.

| Plataforma | Instalador | Comprobaciones |
| --- | --- | --- |
| macOS 13+ · Chip de Apple | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | En un Mac con chip de Apple comprobamos el arranque, la versión, las funciones de Wave 5 y los mensajes locales con imágenes. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | Se verificaron la arquitectura, el contenido del paquete, la notarización y Gatekeeper. No se ha ejecutado en un Mac con Intel. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | Sin firma. Se comprobaron el ejecutable x64 y el módulo nativo al extraerlos del instalador. Aún no se ha instalado ni ejecutado en Windows. |

Antes de instalar, compara el SHA-256 de la descarga con la entrada del mismo nombre en [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt). Si los valores no coinciden o dudas del origen, detén la instalación. [Cómo comprobar el SHA-256](https://www.bandyagents.com/?lang=es-ES#checksums) · [Notas de la versión (中文 / English)](./release-notes/v0.3.0-beta.1.md)

Inicia sesión en tus herramientas de programación y elige **Nuevo grupo de proyecto** en Bandy. En **Configuración → Idioma** puedes elegir uno de los diez idiomas o usar el del sistema.

<br>

## Conoce Bandy en siete preguntas

Bandy se ejecuta localmente. Los modelos en la nube siguen requiriendo conexión a internet y se aplican las tarifas de tu proveedor de IA.

### 1. ¿Qué es Bandy?

Bandy es una aplicación de escritorio para trabajar con múltiples agentes de programación en un solo chat de proyecto. Admite más de 20 herramientas, incluidas Codex, Claude Code y Antigravity. Puedes pedir a un agente que escriba código y a otro que lo revise.

### 2. ¿Tengo que volver a configurar mis proyectos?

Por lo general, no. Inicia sesión primero en tus herramientas de programación. Luego abre Bandy, selecciona proyectos de tu historial local de sesiones y crea un grupo para cada uno con un clic. Si falta un proyecto, elige su carpeta directamente.

### 3. ¿Cómo reduce Bandy el cambio constante entre terminales?

Bandy pasa los comentarios de revisión directamente al agente que escribió el código. En un Ciclo revisión-corrección, Antigravity revisa un parche, Codex lo corrige y Bandy se lo devuelve a Antigravity para una nueva revisión. También puedes pedir a ambos agentes que aborden la misma tarea por separado y elegir qué versión fusionar.

### 4. ¿Puedo deshacer cambios si un agente rompe mi código?

En tareas con punto de control Git, abre la vista previa de reversión. Muestra qué archivos pueden restaurarse y qué ediciones locales están protegidas. Revisa la lista antes de confirmar.

Puedes empezar con una revisión de solo lectura o pedir un plan. En las herramientas con aprobación interactiva, el ajuste inicial es **Autónomo**. También puedes elegir Revisión estricta, Equilibrado o Automático total. Las demás herramientas aplican sus propias reglas en el modo Equilibrado.

### 5. ¿Dónde encuentro las aprobaciones pendientes de todos los proyectos?

Abre la Bandeja de entrada para ver solicitudes de aprobación y sugerencias de traspaso de todos tus proyectos. Pulsa `⌘I` en macOS o `Ctrl+I` en Windows para saltar a una solicitud pendiente.

### 6. ¿Necesito una cuenta de Bandy o una suscripción adicional?

No. Bandy es gratis para siempre, no requiere inicio de sesión y no cobra comisiones. Sigue usando tus suscripciones de IA o claves API existentes. Algunas herramientas pueden pedir su propio inicio de sesión. Siguen aplicándose los precios y límites de tu proveedor.

### 7. ¿Pueden salir de mi equipo el código o las claves de API?

Al usar un modelo en la nube, tu herramienta puede enviar instrucciones, imágenes adjuntas y fragmentos de código al proveedor. Si usas una clave de API, la herramienta la utiliza para autenticarse en el servicio que has configurado.

Bandy gestiona proyectos y tareas localmente. Guarda chats y resultados de tareas en una base de datos SQLite local y mantiene los archivos específicos del proyecto en `.agent-hub/`.

<br>

## En la hoja de ruta

| Etapa | Función | Ejemplo de uso |
| --- | --- | --- |
| W4 *(Publicada · v0.2)* | **Debates y cuotas** | Compara las propuestas de varios agentes, comprueba la cuota disponible y cambia de agente si alcanzas el límite de solicitudes. |
| W5 *(Publicada · v0.3)* | **Imágenes en el chat y la revisión** | Pega, arrastra o selecciona hasta cinco imágenes por mensaje. Los agentes compatibles pueden consultar las originales al revisar y corregir el código. Las respuestas largas también son más fáciles de leer. |
| W6 | **Memoria compartida y seguimiento en segundo plano** | Guarda decisiones del proyecto, pon al día al siguiente agente y, si lo deseas, recibe borradores preparados en segundo plano. |
| W7 | **Vista previa y aprobaciones** | Selecciona un elemento de la página para pedir cambios. Recibe alertas y aprueba tareas en Feishu, DingTalk, Slack o Telegram. |
| W8 | **CLI y MCP** | Busca en la memoria del proyecto, revisa Diffs y traspasa tareas desde un terminal o un cliente MCP. |
| W9 | **Control móvil** | Empareja tu teléfono con un código QR para ver la salida en vivo, aprobar acciones y asignar tareas. |
| W10 | **SSH y Linux** | Ejecuta tareas en un equipo remoto por SSH y revisa los cambios localmente. Instala Bandy en Linux. |

Los próximos pasos pueden cambiar. Consulta las publicaciones de GitHub para confirmar las funciones y las fechas. [GitHub Releases](https://github.com/BandyAgents/bandy/releases)

<br>

**BandyAgents** mantiene Bandy. [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · [@BandyAgents](https://x.com/BandyAgents)

Puedes usar la aplicación de escritorio Bandy en tu equipo gratis, incluso para trabajo comercial. Los servicios de IA de terceros fijan sus propias tarifas y límites de uso.

[Ayuda y soporte](https://www.bandyagents.com/support/?lang=es-ES) · [Seguridad y privacidad](https://www.bandyagents.com/privacy/?lang=es-ES) · [Informar de un problema](https://github.com/BandyAgents/bandy/issues/new/choose) · [Informar de un problema de seguridad en privado](./SECURITY.md) · [Créditos de iconos y licencias](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · **Español** · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)
