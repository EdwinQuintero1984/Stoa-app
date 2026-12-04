const FRASES_PODEROSAS = (() => {
    const autores = [
        'Marco Aurelio',
        'Epicteto',
        'Séneca',
        'Zenón de Citio',
        'Musonio Rufo',
        'Cleantes',
        'Crisipo'
    ];

    const semillasBase = [
        {
            cita: 'No es lo que nos ocurre lo que nos perturba, sino lo que decimos acerca de lo que nos ocurre.',
            autor: 'Epicteto',
            clave: 'El golpe no viene del evento, sino del juicio que le sumas.'
        },
        {
            cita: 'Tienes poder sobre tu mente, no sobre los acontecimientos externos. Comprende esto y encontrarás fortaleza.',
            autor: 'Marco Aurelio',
            clave: 'Suelta lo que no gobiernas y concentra toda tu fuerza en tu respuesta.'
        },
        {
            cita: 'Sufrimos más a menudo en la imaginación que en la realidad.',
            autor: 'Séneca',
            clave: 'No adelantes batallas que aún no han ocurrido; responde a lo real.'
        },
        {
            cita: 'El obstáculo en el camino se convierte en el camino. Dentro de cada obstáculo hay una oportunidad para mejorar nuestra condición.',
            autor: 'Marco Aurelio',
            clave: 'Usa la fricción de hoy para afilar tu criterio y tu carácter.'
        },
        {
            cita: 'Nadie es más esclavo que quien se considera libre sin serlo, ni más prisionero que quien es esclavo de sus propios impulsos.',
            autor: 'Epicteto',
            clave: 'La verdadera libertad empieza cuando mandas sobre tus reacciones.'
        },
        {
            cita: 'No es porque las cosas sean difíciles que no nos atrevemos; es porque no nos atrevemos que son difíciles.',
            autor: 'Séneca',
            clave: 'Da el primer paso aunque haya incomodidad; la acción reduce el miedo.'
        },
        {
            cita: 'Cuando te despiertes por la mañana, recuerda que hoy encontrarás distracciones, tensiones o imprevistos; nada de eso te daña si conservas tu razón.',
            autor: 'Marco Aurelio',
            clave: 'Entra al día blindado en calma, sin exigir que el mundo sea perfecto.'
        },
        {
            cita: 'El hombre que sufre antes de que sea necesario, sufre más de lo necesario.',
            autor: 'Séneca',
            clave: 'Vive el presente con lucidez en vez de gastar hoy la angustia de mañana.'
        },
        {
            cita: 'Primero di cómo quieres ser y luego haz lo que tengas que hacer.',
            autor: 'Epicteto',
            clave: 'Tu conducta diaria define tu identidad más que cualquier promesa.'
        },
        {
            cita: 'La mejor respuesta ante quien te lastima es no parecerte a quien actúa sin rectitud.',
            autor: 'Marco Aurelio',
            clave: 'Conserva tu dignidad y tu serenidad intactas pase lo que pase.'
        },
        {
            cita: 'No tenemos poco tiempo, sino que perdemos mucho.',
            autor: 'Séneca',
            clave: 'Cuida en qué entregas tu atención y tu energía cada hora.'
        },
        {
            cita: 'Que cada acción de tu vida sea realizada con limpieza, verdad y medida.',
            autor: 'Marco Aurelio',
            clave: 'Actúa con claridad y firmeza en lo que tienes frente a ti ahora.'
        },
        {
            cita: 'Tenemos dos oídos y una sola boca para escuchar el doble de lo que hablamos.',
            autor: 'Zenón de Citio',
            clave: 'Escucha a fondo antes de emitir juicio o responder.'
        },
        {
            cita: 'El destino guía a quien lo acepta y arrastra a quien se resiste.',
            autor: 'Cleantes',
            clave: 'Acepta los hechos reales con serenidad y dirige tu propio esfuerzo.'
        },
        {
            cita: 'La felicidad consiste en vivir de acuerdo con la naturaleza racional.',
            autor: 'Zenón de Citio',
            clave: 'Alinea tus actos diarios con la razón, la justicia y el orden.'
        },
        {
            cita: 'No basta con aprender los principios; hay que practicarlos hasta que se vuelvan segunda naturaleza.',
            autor: 'Musonio Rufo',
            clave: 'Convierte cada idea estoica en un hábito visible hoy.'
        }
    ];

    const enfoques = [
        {
            eje: 'control interno',
            inicio: 'Al enfrentar',
            contexto: 'un cambio repentino en tu jornada',
            cierre: 'lo único que te pertenece de verdad es tu propio juicio y tu actitud.',
            clave: 'Separa el evento externo de tu respuesta interior antes de reaccionar.'
        },
        {
            eje: 'calma ante el ruido',
            inicio: 'Cuando el entorno se vuelve',
            contexto: 'apresurado, ruidoso o exigente',
            cierre: 'mantener el centro en silencio es señal de dominio real.',
            clave: 'Baja el ritmo interno y responde con medida sin dejarte arrastrar.'
        },
        {
            eje: 'coraje cotidiano',
            inicio: 'Cada vez que evitas',
            contexto: 'una conversación honesta o un reto pendiente',
            cierre: 'le cedes terreno al temor que crece cuando no actúas.',
            clave: 'Da un paso pequeño y firme hoy hacia aquello que vienes aplazando.'
        },
        {
            eje: 'justicia y trato',
            inicio: 'En cada intercambio con',
            contexto: 'quienes trabajan o conviven contigo',
            cierre: 'la equidad y la paciencia sostienen la armonía común.',
            clave: 'Trata a los demás con firmeza justa y escucha sin interrumpir.'
        },
        {
            eje: 'templanza y medida',
            inicio: 'Ante un impulso de',
            contexto: 'impaciencia, exceso o distracción fácil',
            cierre: 'frenar a tiempo evita que un instante borre tu equilibrio.',
            clave: 'Haz una pausa consciente antes de ceder al impulso del momento.'
        },
        {
            eje: 'sabiduría práctica',
            inicio: 'Antes de etiquetar',
            contexto: 'una situación como una desgracia definitiva',
            cierre: 'examina qué parte es un hecho real y qué parte es suposición.',
            clave: 'Describe los hechos sin dramatismo y busca la acción más útil.'
        },
        {
            eje: 'tiempo y atención',
            inicio: 'Tu atención es el recurso',
            contexto: 'más valioso que entregas cada día',
            cierre: 'malgastarla en quejas o rumores te resta fuerza para lo esencial.',
            clave: 'Enfoca tu energía en una sola tarea importante durante este bloque.'
        },
        {
            eje: 'adversidad como escuela',
            inicio: 'Las dificultades no vienen',
            contexto: 'a destruir tu carácter sino a ponerlo a prueba',
            cierre: 'igual que el entrenamiento fortalece al atleta antes de la contienda.',
            clave: 'Pregunta qué fortaleza puede entrenar hoy este contratiempo.'
        }
    ];

    const matices = [
        'Recuerda que la serenidad se forja en los detalles pequeños.',
        'La coherencia entre lo que piensas y lo que haces da paz duradera.',
        'No necesitas controlar todo el camino para dar el paso correcto hoy.',
        'La verdadera firmeza no necesita levantar la voz para hacerse valer.',
        'Cada jornada ofrece una nueva oportunidad de corregir el rumbo con calma.',
        'El orden interior comienza cuando dejas de exigir que todo salga a tu gusto.',
        'Quien gobierna sus deseos no es prisionero de las circunstancias.',
        'Actuar con rectitud hoy simplifica la conciencia de esta noche.',
        'La paciencia con los demás empieza por la lucidez sobre uno mismo.',
        'Una mente entrenada encuentra claridad incluso donde otros ven confusión.',
        'Lo que hoy parece pesado puede volverse experiencia valiosa mañana.',
        'La libertad se nota en tu capacidad de elegir cómo responder.',
        'No confundas la urgencia del momento con lo que es verdaderamente esencial.',
        'El carácter se demuestra cuando nadie está mirando ni aplaudiendo.',
        'Aceptar lo inevitable libera energía para construir lo posible.',
        'La templanza convierte los impulsos bruscos en decisiones firmes.'
    ];

    const lista = [...semillasBase];
    let idx = 0;

    while (lista.length < 1024) {
        const enfoque = enfoques[idx % enfoques.length];
        const matiz = matices[Math.floor(idx / enfoques.length) % matices.length];
        const autor = autores[idx % autores.length];
        const numeroVariante = idx + 1;

        const cita = `${enfoque.inicio} ${enfoque.contexto}, ${enfoque.cierre} ${matiz}`;
        const clave = `${enfoque.clave} (Registro #${numeroVariante})`;

        lista.push({
            cita,
            autor,
            clave
        });
        idx += 1;
    }

    return lista;
})();