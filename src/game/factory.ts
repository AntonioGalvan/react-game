// ============================================================================
//  🏭  PATRÓN FACTORY METHOD  ·  Zona de trabajo de los alumnos
// ============================================================================
//
//  TODO el patrón vive en ESTE archivo. El resto del juego (Game.tsx) nunca
//  crea enemigos con `new`; solo le pide a una "fábrica" que le dé uno:
//
//        const enemigo = fabrica.spawn()
//
//  Así el juego no depende de los enemigos concretos. Cambiar la dificultad
//  solo cambia QUÉ fábrica se usa, no el código del juego.
//
//  Piezas del patrón (busca cada número más abajo):
//    1) Product          → la interfaz `Enemy` (el contrato de un enemigo)
//    2) ConcreteProducts → Slime, Bat, Ghost, Dragon (enemigos concretos)
//    3) Creator          → la clase abstracta `EnemyFactory`,
//                          que declara el "factory method" `createEnemy()`
//    4) ConcreteCreators → EasyEnemyFactory (siempre el mismo enemigo)
//                          HardEnemyFactory (un enemigo aleatorio)
//
//  💡 EJERCICIO SUGERIDO: crea un enemigo nuevo (p. ej. `Wizard`) y añádelo al
//     roster de `HardEnemyFactory`. ¡No deberías tocar Game.tsx para nada!
// ============================================================================

/* -------------------------------------------------------------------------- */
/* 1) PRODUCT — el contrato que cumple cualquier enemigo                       */
/* -------------------------------------------------------------------------- */

/** Lo que produce un enemigo cada vez que ataca. */
export interface Attack {
  /** Emoji del proyectil que dispara. */
  emoji: string
  /** Daño (golpes) que provoca al jugador. */
  damage: number
  /** Milisegundos entre un ataque y el siguiente. */
  cooldown: number
}

/** El "producto" del patrón: cualquier enemigo cumple este contrato. */
export interface Enemy {
  /** Nombre visible del enemigo. */
  readonly name: string
  /** Emoji con el que se dibuja en pantalla. */
  readonly emoji: string
  /** Color de acento (aura, etiqueta…). */
  readonly color: string
  /** Cada enemigo ataca a SU manera (esto es el polimorfismo). */
  attack(): Attack
}

/* -------------------------------------------------------------------------- */
/* 2) CONCRETE PRODUCTS — los enemigos concretos                               */
/* -------------------------------------------------------------------------- */

class Slime implements Enemy {
  name = 'Slime'
  emoji = '🟢'
  color = '#4ade80'
  attack(): Attack {
    return { emoji: '💧', damage: 1, cooldown: 1500 }
  }
}

class Bat implements Enemy {
  name = 'Murciélago'
  emoji = '🦇'
  color = '#a78bfa'
  attack(): Attack {
    return { emoji: '💨', damage: 1, cooldown: 850 }
  }
}

class Ghost implements Enemy {
  name = 'Fantasma'
  emoji = '👻'
  color = '#93c5fd'
  attack(): Attack {
    return { emoji: '🔮', damage: 1, cooldown: 1300 }
  }
}

class Dragon implements Enemy {
  name = 'Dragón'
  emoji = '🐉'
  color = '#fb923c'
  attack(): Attack {
    return { emoji: '🔥', damage: 2, cooldown: 1700 }
  }
}

/* -------------------------------------------------------------------------- */
/* 3) CREATOR — declara el FACTORY METHOD                                      */
/* -------------------------------------------------------------------------- */

export abstract class EnemyFactory {
  /**
   * 🏭 FACTORY METHOD.
   * Cada fábrica concreta decide QUÉ enemigo concreto crear.
   */
  protected abstract createEnemy(): Enemy

  /**
   * Lógica común a TODAS las fábricas. El juego llama a `spawn()` y no le
   * importa qué enemigo concreto recibe: solo sabe que es un `Enemy`.
   */
  spawn(): Enemy {
    return this.createEnemy()
  }
}

/* -------------------------------------------------------------------------- */
/* 4) CONCRETE CREATORS — una fábrica por dificultad                           */
/* -------------------------------------------------------------------------- */

/** FÁCIL: siempre crea el mismo tipo de enemigo. */
export class EasyEnemyFactory extends EnemyFactory {
  protected createEnemy(): Enemy {
    return new Slime()
  }
}

/** DIFÍCIL: crea un enemigo aleatorio del roster. */
export class HardEnemyFactory extends EnemyFactory {
  private readonly roster: Array<new () => Enemy> = [Slime, Bat, Ghost, Dragon]

  protected createEnemy(): Enemy {
    const i = Math.floor(Math.random() * this.roster.length)
    const ChosenEnemy = this.roster[i]
    return new ChosenEnemy()
  }
}

/* -------------------------------------------------------------------------- */
/*  Selector de fábrica según la dificultad elegida en el menú.                */
/*  Esta es la ÚNICA función que el juego necesita conocer del patrón.         */
/* -------------------------------------------------------------------------- */

export type Difficulty = 'easy' | 'hard'

export function getEnemyFactory(difficulty: Difficulty): EnemyFactory {
  return difficulty === 'easy' ? new EasyEnemyFactory() : new HardEnemyFactory()
}
