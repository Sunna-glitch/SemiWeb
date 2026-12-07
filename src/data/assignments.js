/**
 * Contenido de las 16 asignaciones de recuperación.
 * Este archivo es independiente de los componentes visuales:
 * para añadir o modificar una asignación basta con editar esta lista.
 */

export const assignments = [
  {
    id: 1,
    title: 'Práctica del Dominio de la doctrina 10',
    reflection:
      'Aprendí que no basta con conocer las enseñanzas de Jesucristo, sino que también debemos aplicarlas en nuestra vida diaria. Esto nos ayuda a tomar mejores decisiones y a enfrentar diferentes situaciones siguiendo sus enseñanzas.',
  },
  {
    id: 2,
    title: 'Habacuc: A la espera de respuestas a nuestras preguntas sinceras',
    reflection:
      'Según lo que entendí, podemos tener dudas sobre nuestra fe y aún así seguir confiando en Dios. A veces las respuestas tardan en llegar, pero debemos tener paciencia y mantener nuestra confianza en Él.',
  },
  {
    id: 3,
    title: 'Miqueas: ¿Qué pide Jehová de ti?',
    reflection:
      'Aprendí que para agradar a Dios debemos actuar con justicia, tratar a los demás con misericordia y mantener una actitud humilde. También debemos demostrar esos valores mediante nuestras acciones, no solamente con palabras.',
  },
  {
    id: 4,
    title: 'Juventud de Israel: Estudiar las enseñanzas de los líderes de la Iglesia',
    reflection:
      'Yo comprendí que debemos escuchar los consejos de nuestros líderes religiosos y poner en práctica las enseñanzas que nos ayudan a mejorar como personas. Sus mensajes pueden orientarnos para tomar buenas decisiones y acercarnos más a Dios.',
  },
  {
    id: 5,
    title: 'Buscar un mentor: El Señor pone en nuestro camino modelos a seguir',
    reflection:
      'Esta lección me enseñó que tener personas con experiencia que nos orienten puede ayudarnos a alcanzar nuestras metas y tomar mejores decisiones. También es importante aprender de sus experiencias y aceptar sus consejos.',
  },
  {
    id: 6,
    title: 'Jonás: Tú eres Dios clemente y piadoso',
    reflection:
      'Lo que aprendí es que, aunque cometamos errores, Dios sigue teniendo misericordia de nosotros y nos da oportunidades para cambiar y mejorar. Esto también nos enseña que debemos ser comprensivos y tener misericordia con los demás.',
  },
  {
    id: 7,
    title: 'Amós 8: Vencer el hambre espiritual',
    reflection:
      'Según lo que entendí, así como necesitamos alimento para nuestro cuerpo, también necesitamos alimentar nuestro espíritu mediante las enseñanzas de Dios. Por eso es importante dedicar tiempo a estudiar las Escrituras y fortalecer nuestra fe.',
  },
  {
    id: 8,
    title: 'Amós 3; 7: El Señor revela la verdad por medio de Sus profetas',
    reflection:
      'Aprendí que debemos buscar orientación en las enseñanzas de Dios y prestar atención a los mensajes de sus profetas. De esta manera podemos encontrar una guía para nuestra vida y evitar confundirnos con tantas opiniones diferentes.',
  },
  {
    id: 9,
    title: 'Acciones que invitan al Espíritu Santo durante el estudio de las Escrituras',
    reflection:
      'Comprendí que estudiar las Escrituras requiere dedicación y atención. No se trata solamente de leer, sino también de reflexionar sobre lo que aprendemos, comprender su significado y pensar en cómo podemos aplicarlo en nuestra vida.',
  },
  {
    id: 10,
    title: 'Evalúa tu aprendizaje 9: Jeremías–Joel',
    reflection:
      'Esta lección me hizo reflexionar sobre la importancia de evaluar nuestro progreso y reconocer lo que hemos aprendido. También nos recuerda que debemos identificar en qué podemos mejorar para continuar creciendo espiritualmente.',
  },
  {
    id: 11,
    title: 'Joel: Derramaré mi Espíritu',
    reflection:
      'Aprendí que Dios puede guiarnos mediante el Espíritu Santo y que debemos estar atentos para reconocer su influencia en nuestras vidas. Su guía puede ayudarnos a encontrar respuestas y tomar mejores decisiones.',
  },
  {
    id: 12,
    title: 'Oseas: El amor y la misericordia del Señor',
    reflection:
      'Según lo que entendí, el amor de Dios no desaparece cuando cometemos errores. Siempre podemos arrepentirnos, acercarnos nuevamente a Él y recibir su misericordia, porque nos ofrece oportunidades para cambiar.',
  },
  {
    id: 13,
    title: 'Desarrollar hábitos saludables: Jesucristo puede ayudarnos a cambiar nuestros hábitos',
    reflection:
      'Esta lección me enseñó que nuestros hábitos influyen mucho en nuestra vida y en nuestras decisiones. Por eso debemos desarrollar buenas costumbres y buscar la ayuda de Jesucristo para cambiar aquellas que no nos benefician.',
  },
  {
    id: 14,
    title: 'Daniel 6: Encontrar verdades del Evangelio en las Escrituras',
    reflection:
      'Yo comprendí que las historias de la Biblia contienen enseñanzas que podemos utilizar en nuestra vida. Por ejemplo, la historia de Daniel nos muestra la importancia de mantener nuestra fe y confianza en Dios incluso cuando enfrentamos situaciones difíciles.',
  },
  {
    id: 15,
    title: 'Daniel 3: Nuestro Dios puede librarnos. Y si no',
    reflection:
      'Aprendí que debemos confiar en Dios incluso cuando las cosas no salen como queremos. Tener fe también significa aceptar que no siempre recibiremos las respuestas que esperamos, pero podemos seguir confiando en Él.',
  },
  {
    id: 16,
    title: 'Daniel 2: Un reino que no será jamás destruido',
    reflection:
      'Según lo que entendí, esta lección nos enseña que el reino de Dios es eterno y que sus promesas permanecerán a pesar de los cambios que ocurran en el mundo. También nos invita a fortalecer nuestra fe y confiar en sus enseñanzas.',
  },
]

export const totalAssignments = assignments.length

/** Devuelve una asignación por su id, o null si no existe. */
export function getAssignment(id) {
  return assignments.find((a) => a.id === id) ?? null
}

/** Devuelve la asignación anterior (o null en el límite inferior). */
export function getPrevious(id) {
  return getAssignment(id - 1)
}

/** Devuelve la asignación siguiente (o null en el límite superior). */
export function getNext(id) {
  return getAssignment(id + 1)
}

/** Formatea el número de asignación con dos dígitos (01, 02, ... 16). */
export function formatNumber(id) {
  return String(id).padStart(2, '0')
}
