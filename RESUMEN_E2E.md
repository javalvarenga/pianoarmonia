# Resumen de Suite E2E Cypress - PianoArmonia

Esta suite de pruebas E2E valida el flujo de selección de acordes y la consistencia de la información mostrada al usuario.

## Casos de Prueba
- **Chord Selector (`chord-selector.cy.js`)**:
  - **Validación de Selector**: Verifica que el componente de selección de acordes esté visible y permita la selección de opciones.
  - **Flujo de Navegación**: Valida que al hacer clic en una nota de escala desde la Home, la aplicación navegue correctamente a la página de colección de escalas.

## Ejecución
Para ejecutar las pruebas en un entorno con Cypress instalado y el servidor de desarrollo corriendo:

```bash
pnpm cypress:run
```

## Configuración
- `baseUrl`: `http://localhost:5173`
- `specPattern`: `cypress/e2e/**/*.cy.{js,jsx,ts,tsx}`
