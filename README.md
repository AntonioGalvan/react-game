# 🏭 Factory Forge — aprende el patrón *Factory Method*

Mini juego 2D en **React + TypeScript** pensado para enseñar el patrón de diseño
**Factory Method**. Caminas con un mago; al llegar al **centro** de la pantalla
se invoca un enemigo (creado por una *fábrica*) que ataca continuamente.

- **Fácil** → una fábrica que crea **siempre el mismo** enemigo.
- **Difícil** → una fábrica que crea un enemigo **aleatorio**.

Todos los recursos visuales son **emoji + CSS**, así que no hay imágenes con
derechos de autor.

## 🚀 Cómo ejecutar (usa **pnpm**)

```bash
pnpm install      # instalar dependencias
pnpm dev          # servidor de desarrollo (Vite)
pnpm build        # compilar para producción
pnpm preview      # previsualizar el build
pnpm lint         # ESLint
```

## 🎮 Controles

- `←` `→` o `A` `D` — caminar
- `P` o `Esc` — pausar / reanudar
- Menú inicial — elegir dificultad y empezar

## 🧠 ¿Dónde está el patrón? (la "zona de los alumnos")

Todo el patrón está **aislado** en un único archivo:

```
src/game/factory.ts
```

Ahí viven las cuatro piezas del Factory Method:

| Pieza | En el código |
| --- | --- |
| **Product** | `interface Enemy` |
| **Concrete Products** | `Slime`, `Bat`, `Ghost`, `Dragon` |
| **Creator** (factory method) | `abstract class EnemyFactory` → `createEnemy()` |
| **Concrete Creators** | `EasyEnemyFactory`, `HardEnemyFactory` |

El juego (`src/game/Game.tsx`) **nunca** usa `new` para crear enemigos; solo
pide uno a la fábrica:

```ts
const factory = getEnemyFactory(difficulty) // elige la fábrica concreta
const enemy = factory.spawn()               // factory method en acción
```

### ✏️ Ejercicio sugerido

Crea un enemigo nuevo (por ejemplo `Wizard`) en `src/game/factory.ts` y añádelo
al `roster` de `HardEnemyFactory`. Si el patrón está bien aplicado, **no harás
falta tocar `Game.tsx`** para que el nuevo enemigo aparezca en el juego.

## 🗂️ Estructura

```
src/
├── App.tsx            # solo monta el juego
├── index.css          # estilos globales
└── game/
    ├── factory.ts     # ⭐ PATRÓN FACTORY METHOD (trabajen aquí)
    ├── Game.tsx       # bucle del juego, entrada y render
    └── game.css       # estilos del juego
```
