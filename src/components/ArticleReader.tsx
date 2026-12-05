import React, { useEffect, useState } from 'react';
import { ARTICLES, ArticleData, Language, UI_TEXT } from '../data/articlesData';
import { ArrowLeft, ArrowRight, Check, Clock, Link2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ArticleReaderProps {
  article: ArticleData;
  lang: Language;
  onBack: () => void;
  onSelectArticle: (id: string) => void;
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  article,
  lang,
  onBack,
  onSelectArticle
}) => {
  const t = UI_TEXT[lang];
  const isEs = lang === 'es';

  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentIndex = ARTICLES.findIndex((a) => a.id === article.id);
  const prevArticle = currentIndex > 0 ? ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < ARTICLES.length - 1
      ? ARTICLES[currentIndex + 1]
      : null;

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setReadProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [article.id]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <div className="w-full relative">
      {/* Sticky Reading Progress Bar */}
      <div className="fixed top-14 sm:top-16 left-0 right-0 h-[3px] bg-[#E2E2DC]/60 z-30 pointer-events-none">
        <div
          className="h-full bg-[#0051FF] transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="w-full max-w-[780px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="bg-white border border-[#E2E2DC] shadow-[0_20px_40px_rgba(0,0,0,0.04)] p-6 sm:p-10 md:p-12">
          {/* Top Bar: Back Link & Copy Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[#0051FF] hover:underline font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold transition-transform hover:-translate-x-0.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isEs ? 'Volver al Blog' : 'Back to Blog'}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E2E2DC] hover:border-[#0051FF] text-xs font-mono uppercase tracking-wider text-[#5A6065] hover:text-[#0051FF] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                  <span className="text-[#059669]">{t.linkCopied}</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{t.copyLink}</span>
                </>
              )}
            </button>
          </div>

          {/* Article Header */}
          <header className="mb-8 sm:mb-10 pb-6 border-b border-[#F0F0EC]">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-2.5 py-0.5 bg-[#0051FF]/10 text-[#0051FF] font-mono text-[11px] uppercase tracking-wider font-semibold">
                {article.categoryLabel[lang]}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#5A6065]">
                <Clock className="w-3.5 h-3.5" />
                {article.readTimeMinutes} {t.readTimeSuffix}
              </span>
            </div>
            <div className="text-[#5A6065] text-xs sm:text-sm font-mono mb-3">
              {article.authorLine[lang]}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-[2.5rem] font-bold tracking-tight text-[#111315] leading-[1.15] text-balance">
              {article.title[lang]}
            </h1>
          </header>

        {/* Article Content */}
        <section className="space-y-6 text-[1.05rem] sm:text-[1.12rem] leading-[1.8] text-[#1d1d1f]">
          {/* 1. SPLIT STEP MISCONCEPTION */}
          {article.id === 'split-step-misconception' && (
            <>
              <p>
                {isEs
                  ? 'Durante décadas, muchos entrenadores han usado un ejercicio muy simple para enseñar ritmo y seguimiento visual: el "Bote-Golpe" (Bounce-Hit). Dices "Bote" cuando la pelota pica de tu lado y "Golpe" cuando haces contacto.'
                  : 'For decades, coaches have used a simple drill to teach tracking and timing: "Bounce-Hit." You say "Bounce" when the ball lands on your side, and "Hit" when you make contact.'}
              </p>
              <p>
                {isEs
                  ? 'Da un ritmo claro, ayuda a concentrarse y mantiene los pies activos. Pero con lo rápido que se juega hoy desde el fondo, la ciencia del deporte muestra algo importante: moverte como un metrónomo fijo puede hacerte llegar tarde a la pelota.'
                  : 'It creates an easy rhythm, calms the mind, and keeps your feet moving. But with how fast baseline rallies are today, sport science shows that treating footwork like a steady metronome can actually slow you down.'}
              </p>
              <p>
                {isEs
                  ? 'Para ver por qué, basta con mirar al otro lado de la red en el momento exacto del "Golpe".'
                  : 'To see why, look across the net at the exact moment your opponent hits the ball.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? 'El Problema del Aterrizaje Neutral' : 'The Problem with a Neutral Landing'}
              </h2>
              <p>
                {isEs
                  ? 'En la versión clásica del ejercicio, el "Golpe" del rival funciona como la señal de salida. Antes se enseñaba que, justo cuando el oponente golpea, tú debes hacer un split-step simétrico: caer parejo sobre ambos pies, totalmente neutral, listo para salir a la izquierda o a la derecha.'
                  : 'In the classic version of the drill, the opponent’s "Hit" acts like a starting gun. Old coaching manuals taught that as the opponent strikes the ball, you should do a symmetrical split step—landing evenly on both feet, completely neutral, ready to move left or right.'}
              </p>
              <p>
                {isEs
                  ? 'El problema es que esa idea supone algo que casi no existe en el tenis moderno: tiempo de sobra.'
                  : 'That idea assumes you have something modern tennis rarely gives you: extra time.'}
              </p>
              <p>
                {isEs
                  ? 'Cuando el rival tira bolas rápidas y con mucho topspin, esperar a que golpee para recién caer plano te deja un paso atrás. Si aterrizas totalmente neutral después del impacto, ya vas tarde.'
                  : 'When players trade fast, heavy topspin shots, waiting for contact before landing flat-footed puts you behind right away. If you land completely neutral after the ball is hit, you are already late.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? 'Qué Pasa Realmente en el Aire' : 'What Actually Happens in Mid-Air'}
              </h2>
              <p>
                {isEs
                  ? 'Aquí es donde el ritmo clásico choca con la biomecánica moderna. Según el manual de Entrenador de Rendimiento de Tenis (TPT) de la ITPA, la idea tradicional del split-step es un mito muy extendido. El video en cámara lenta de jugadores profesionales muestra que el split-step no es una pausa neutral, sino un arranque activo.'
                  : 'This is where old-school rhythm runs into modern biomechanics. According to the ITPA Tennis Performance Trainer (TPT) manual, the classic idea of the split step is a common myth. Slow-motion video of pro players shows the split step is not a neutral pause—it is an active launch.'}
              </p>
              <p>
                {isEs
                  ? 'El manual de la ITPA señala que los profesionales no esperan a tocar el suelo para decidir hacia dónde correr. Reaccionan mientras todavía están en el aire.'
                  : 'The ITPA TPT manual points out that pro players do not wait until their feet hit the ground to decide where to go. They start reacting while they are still in the air.'}
              </p>
              <p>
                {isEs
                  ? 'Antes de aterrizar, el jugador ya leyó hacia dónde va la pelota. Por ejemplo, si un jugador diestro ve que tiene que ir hacia su derecha:'
                  : 'Before their feet even touch the court, they have already read the incoming ball. If a right-handed player sees they need to move to their forehand:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Gira ligeramente la cadera hacia afuera mientras aún está en el aire.'
                    : 'They turn their hip slightly outward while still in the air.'}
                </li>
                <li>
                  {isEs
                    ? 'Cae de forma asimétrica, apoyando primero el pie más alejado de la pelota (en este caso, carga primero la pierna izquierda para impulsarse hacia la derecha).'
                    : 'They land asymmetrically, putting the outside foot down a fraction of a second first (loading the left leg to push off to the right).'}
                </li>
                <li>
                  {isEs
                    ? 'El pie derecho aterriza apuntando hacia la pelota, cargando las piernas como un resorte para salir con fuerza.'
                    : 'Their right foot lands pointing toward the ball, loading the legs like a spring for a faster first step.'}
                </li>
              </ul>

              {/* Original Flow Container Diagram */}
              <div className="bg-[#f5f5f7] p-5 rounded-xl font-mono-tabular text-xs sm:text-sm leading-relaxed my-7 overflow-x-auto text-[#424245] border border-[#e5e5e7]">
                <div className="whitespace-pre-wrap">
                  {isEs
                    ? `Ritmo Clásico: [Oponente Golpea] ➔ [Aterrizas Neutral] ➔ [Lees Dirección] ➔ [Te Mueves]\nRitmo Moderno: [Oponente Prepara] ➔ [Estás en el Aire] ➔ [Lees y Rotas en el Aire] ➔ [Aterrizaje Asimétrico]`
                    : `Classic Rhythm: [Opponent Hits] ➔ [You Land Neutrally] ➔ [You Read Direction] ➔ [You Move]\nModern Rhythm:  [Opponent Prepares] ➔ [You Airborne] ➔ [You Read & Rotate Mid-Air] ➔ [Asymmetric Landing]`}
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? 'La Ciencia Detrás: El Ciclo de Estiramiento-Acortamiento' : 'The Science Behind It: The Stretch-Shortening Cycle'}
              </h2>
              <p>
                {isEs
                  ? 'Para respaldar lo que explica la ITPA, los investigadores también han medido este movimiento en laboratorio. Un estudio de Nieminen et al. (European Journal of Sports Science) analizó por qué un buen split-step acelera tanto la salida.'
                  : 'To back up what the ITPA teaches, researchers have measured this movement closely. A study by Nieminen et al. (European Journal of Sports Science) looked at why a well-timed split step speeds up your first move.'}
              </p>
              <p>
                {isEs
                  ? 'Encontraron que un split-step bien sincronizado aumenta las fuerzas de reacción del suelo (GRF) y aprovecha el ciclo de estiramiento-acortamiento (SSC). Los jugadores avanzados activan los músculos de las piernas y los tobillos justo antes de tocar la cancha.'
                  : 'They found that a well-timed split step increases ground reaction forces (GRF) and taps into the stretch-shortening cycle (SSC). High-level players pre-activate their leg and ankle muscles before they even touch the court.'}
              </p>
              <p>
                {isEs
                  ? 'Al leer la pelota en el aire y tensar las piernas antes de caer, la energía elástica no se pierde al aterrizar: funciona como un resorte que te empuja de inmediato hacia la bola. Si usas un "Bote-Golpe" rígido de la vieja escuela, pierdes justo esa ventana en el aire.'
                  : 'By reading the ball mid-air and bracing the legs on the way down, that stored energy isn’t wasted when you land. It works like a spring and pushes you toward the ball faster. A strict, old-school "Bounce-Hit" rhythm makes you miss that window.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? 'Cómo Actualizar el Ejercicio' : 'How to Update the Drill'}
              </h2>
              <p>
                {isEs
                  ? '¿Significa esto que el "Bote-Golpe" ya no sirve? Para nada.'
                  : 'Does this mean "Bounce-Hit" is useless? Not at all.'}
              </p>
              <p>
                {isEs
                  ? 'Sigue siendo muy útil para principiantes e intermedios a los que les cuesta seguir la pelota, se ponen nerviosos o se quedan quietos. Ayuda a conectar la vista con el momento del impacto.'
                  : 'It is still a great drill for beginners and intermediate players who struggle with tracking the ball, nerves, or flat feet. It builds the basic link between your eyes and your timing.'}
              </p>
              <p>
                {isEs
                  ? 'Pero para el tenis actual, solo necesita un pequeño cambio de enfoque. En lugar de ver el "Golpe" del rival como el momento para caer quieto y parejo, úsalo como el punto en el que ya estás en el aire leyendo la bola y girando la cadera antes de pisar la cancha.'
                  : 'For today’s game, though, it needs a small update. Stop treating the opponent’s "Hit" as a cue to land flat and balanced. Treat it as the moment you are already in the air, reading the shot and turning your hips before your feet touch the ground.'}
              </p>

              <div className="bg-[#0071e3]/6 p-6 rounded-2xl text-center font-semibold text-base sm:text-lg mt-10 border border-[#0071e3]/15 text-[#1d1d1f]">
                {isEs
                  ? 'El "Golpe" del rival no es solo una señal para aterrizar: es tu momento para leer, girar y cargar las piernas antes de pisar la cancha.'
                  : 'The opponent’s "Hit" isn’t just a cue to land—it’s your window to read, turn, and load your legs before your feet hit the court.'}
              </div>
            </>
          )}

          {/* 2. SLOWER TENNIS BALLS */}
          {article.id === 'slower-tennis-balls' && (
            <>
              <p>
                {isEs
                  ? 'Entra a casi cualquier club de tenis y verás pelotas de baja compresión —rojas, naranjas y de punto verde— guardadas en las canastas de los programas infantiles. Por eso existe un prejuicio muy común: muchos adultos ven una de estas pelotas y piensan "eso es para niños, yo necesito entrenar con pelotas amarillas de verdad".'
                  : 'Walk onto almost any tennis club and you will see low-compression balls—Red, Orange, and Green Dot—sitting in the kids’ bins. Because of that, a common myth stuck: adult players look at a slower ball and think, "Those are for kids. I need to practice with real yellow balls."'}
              </p>
              <p>
                {isEs
                  ? 'Ese es uno de los mayores errores en la enseñanza del tenis. Las pelotas más lentas no tienen nada que ver con la edad: son una herramienta para aprender mejor a cualquier nivel.'
                  : 'That is one of the biggest myths in tennis coaching. Slower balls aren’t about age—they are a tool to make the game easier to learn at any level.'}
              </p>
              <p>
                {isEs
                  ? 'Tengas 12, 35 o 60 años, si estás trabajando en tus golpes de fondo o en tu toma de decisiones, bajar la velocidad de la pelota puede acelerar mucho tu progreso. Veamos por qué funcionan tan bien.'
                  : 'Whether you are 12, 35, or 60, if you are working on your groundstrokes or court awareness, using a slower ball can speed up your progress a lot. Here is why they work so well.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '1. Evitar los Malos Hábitos de la Pelota Amarilla'
                  : '1. Avoiding the Bad Habits of Yellow Balls'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando un adulto principiante o intermedio entrena solo con pelotas amarillas, suele verse superado por la velocidad. La pelota viaja rápido y pica demasiado alto para su zona cómoda de golpeo. En vez de construir buena técnica, entra en modo de defensa y aparecen tres problemas clásicos:'
                  : 'When a beginner or intermediate adult trains only with standard yellow balls, the ball moves too fast and bounces too high for their comfort zone. Instead of building clean strokes, they just try to get the ball back, which leads to three common habits:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>{isEs ? 'Swings Cortos:' : 'Short Swings:'}</strong>{' '}
                  {isEs
                    ? 'Frenan la terminación por miedo a mandar la pelota larga.'
                    : 'Players cut off their follow-through because they are afraid of hitting the ball out.'}
                </li>
                <li>
                  <strong>{isEs ? 'Impactos Tardíos:' : 'Late Contact:'}</strong>{' '}
                  {isEs
                    ? 'Golpean detrás del cuerpo, perdiendo control y potencia.'
                    : 'The ball gets past their hips before they swing, breaking down their control and power.'}
                </li>
                <li>
                  <strong>{isEs ? 'Pies Quietos:' : 'Stiff Footwork:'}</strong>{' '}
                  {isEs
                    ? 'La velocidad los apura, los pies se traban y terminan estirándose fuera de equilibrio.'
                    : 'The speed rushes them, their feet freeze, and they end up reaching off-balance.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Al bajar la velocidad y controlar el bote, las pelotas más lentas te dan el tiempo necesario para acomodarte, apoyar bien las piernas y hacer un swing completo y relajado.'
                  : 'By slowing the ball down and keeping the bounce lower, low-compression balls give you time to set your feet, stay balanced, and take a full, relaxed swing.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '2. Más Espacio Mental para Pensar en Táctica'
                  : '2. More Room to Think About Tactics'}
              </h2>
              <p>
                {isEs
                  ? 'El tenis no es solo pegarle a la pelota; es tomar decisiones rápidas en la cancha. Pero para pensar en táctica necesitas margen mental. Si toda tu atención se va en intentar hacer contacto con una bola demasiado rápida, no puedes leer el punto.'
                  : 'Tennis is not just about hitting the ball—it is about making smart decisions on court. If all your focus is spent just trying to make contact with a fast yellow ball, there is no mental room left for tactics.'}
              </p>
              <p>
                {isEs
                  ? 'Las pelotas más lentas bajan el ritmo del juego y te permiten empezar a ver la cancha con claridad:'
                  : 'Slower balls calm the pace of the rally so you can actually start playing smart tennis:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Mirar dónde está parado el rival antes de elegir hacia dónde tirar.'
                    : 'Noticing where your opponent is standing before you pick a target.'}
                </li>
                <li>
                  {isEs
                    ? 'Decidir cuándo jugar una bola cruzada segura y cuándo atacar paralelo.'
                    : 'Choosing when to hit a safe crosscourt ball versus going down the line.'}
                </li>
                <li>
                  {isEs
                    ? 'Reconocer temprano una pelota corta para subir a la red.'
                    : 'Spotting short balls early and moving forward to the net.'}
                </li>
              </ul>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '3. Más Golpes Limpios por Hora de Práctica'
                  : '3. More Clean Reps Per Practice'}
              </h2>
              <p>
                {isEs
                  ? 'La técnica mejora a base de buenas repeticiones. Con pelotas amarillas, los peloteos de adultos principiantes suelen durar 1 o 2 golpes antes del error. Eso termina en prácticas cortadas y frustrantes donde casi no se juega.'
                  : 'Clean strokes come from hitting lots of good balls. With yellow balls, beginner adult rallies often end after one or two rushed shots. That makes practice choppy and frustrating.'}
              </p>
              <p>
                {isEs
                  ? 'Cambiar a una pelota más lenta cambia todo. De pronto los peloteos pasan fácilmente de 6, 8 o 10 golpes. Eso trae tres ventajas claras:'
                  : 'Switching to a slower ball changes that right away. Rallies easily stretch to 6, 8, or 10 shots, which gives you three big benefits:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Muchos más impactos de calidad por hora, lo que acelera la memoria muscular.'
                    : 'Far more clean contacts per hour, building muscle memory much faster.'}
                </li>
                <li>
                  {isEs
                    ? 'Mejor trabajo físico al moverte en peloteos más largos y reales.'
                    : 'Better cardio and footwork from playing longer, continuous rallies.'}
                </li>
                <li>
                  {isEs
                    ? 'Menos frustración y mucho más disfrute al sentir ritmo real en cancha.'
                    : 'Less frustration and more confidence once you feel real rhythm on court.'}
                </li>
              </ul>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '4. Por Qué Incluso los Profesionales las Usan'
                  : '4. Why Even Pro Players Use Them'}
              </h2>
              <p>
                {isEs
                  ? 'Pensar que estas pelotas son solo para principiantes ignora cómo entrenan los jugadores avanzados. Muchos entrenadores usan pelotas de menor compresión con jugadores competitivos cuando quieren pulir detalles específicos sin preocuparse por la velocidad:'
                  : 'Calling slower balls "beginner gear" ignores how pro coaches actually use them. Plenty of top coaches bring out lower-compression balls with advanced players when they want to fine-tune a detail without fighting extra speed:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Corregir cambios técnicos delicados, como la preparación de la derecha o la soltura de la muñeca.'
                    : 'Working on small technique changes, like a new forehand takeback or a looser wrist.'}
                </li>
                <li>
                  {isEs
                    ? 'Drills intensos de juego de pies y recuperación defensiva donde importa sostener el peloteo.'
                    : 'Tough footwork and defensive recovery drills where keeping the rally going matters most.'}
                </li>
                <li>
                  {isEs
                    ? 'Practicar aceleración de raqueta pegando fuerte sin miedo a que la bola se vaya larga.'
                    : 'Building racket-head speed by swinging freely without worrying about sailing the ball long.'}
                </li>
              </ul>

              <div className="bg-[#f5f5f7] p-7 rounded-2xl my-9 border-l-4 border-[#1d1d1f]">
                <h3 className="text-lg font-semibold text-[#1d1d1f] mt-0 mb-2">
                  {isEs ? 'La Regla de la Pelota Adecuada' : 'Match the Ball to Your Game'}
                </h3>
                <p className="m-0 text-base text-[#1d1d1f]">
                  {isEs
                    ? 'En el golf no usas el driver para todos los tiros; eliges el palo según la situación. En el tenis pasa lo mismo con la pelota. Si la pelota viaja demasiado rápido para tu técnica actual, no estás entrenando: solo estás reaccionando como puedes.'
                    : "In golf, you don't hit every shot with a driver—you pick the right club. Tennis is the same with the ball. If the ball is moving too fast for your technique to keep up, you aren't really practicing—you're just guessing."}
                </p>
              </div>

              <div className="bg-[#0071e3]/6 p-6 rounded-2xl text-center font-semibold text-base sm:text-lg mt-10 border border-[#0071e3]/15 text-[#1d1d1f]">
                {isEs
                  ? 'La meta es formar jugadores con buena técnica que puedan pensar el punto, no jugadores apurados tratando de sobrevivir a la velocidad.'
                  : 'The goal is to build players with clean strokes who can think through a point—not rushed hitters just trying to keep up with the speed.'}
              </div>
            </>
          )}

          {/* 3. FASTER TENNIS BALLS */}
          {article.id === 'faster-tennis-balls' && (
            <>
              <p>
                {isEs
                  ? 'Uno de los errores más comunes en el desarrollo de jugadores es apurarlos para pasar de pelota roja a naranja, verde y amarilla solo por la edad. Muchos padres y jugadores ven ese camino como una carrera contra el calendario.'
                  : 'One of the most common mistakes in player development is rushing players from Red to Orange, Green, and Yellow balls just because of their age. Parents and players often treat moving up like a race against the calendar.'}
              </p>
              <p>
                {isEs
                  ? 'Pero organizaciones como la ITF, la USTA y el PTR coinciden en lo mismo: el cambio debe depender del nivel de juego, no del cumpleaños. Pasar a una pelota más rápida antes de tener el control necesario frena el progreso y crea malos hábitos difíciles de corregir después.'
                  : 'Organizations like the ITF, USTA, and PTR all say the same thing: moving up should be based on skill, not age. Switching to a faster ball before a player can handle it slows down their progress and creates habits that are hard to fix later.'}
              </p>
              <p>
                {isEs
                  ? 'Para saber si un jugador está realmente listo para una pelota más rápida, vale la pena fijarse en cuatro señales claras:'
                  : 'To tell if a player is truly ready for a faster ball, look for four clear signs:'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '1. Mantener Buena Técnica en Peloteos Largos'
                  : '1. Clean Strokes in Longer Rallies'}
              </h2>
              <p>
                {isEs
                  ? 'Un jugador está listo para subir de pelota cuando su técnica se mantiene limpia incluso en peloteos exigentes. Algunas señales claras:'
                  : 'A player is ready to move up when their strokes hold together during real rallies, not just hand-fed drills. Look for:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Sostener peloteos controlados de 5 a 10 bolas profundas con regularidad.'
                    : 'Consistently keeping 5 to 10 controlled shots going deep in the court.'}
                </li>
                <li>
                  {isEs
                    ? 'Repetir la misma preparación, punto de contacto y terminación en cada golpe.'
                    : 'Using a repeatable backswing, contact point, and follow-through on most shots.'}
                </li>
                <li>
                  {isEs
                    ? 'Controlar la altura y profundidad de la pelota usando topspin o slice a propósito.'
                    : 'Controlling depth and height on purpose with topspin or slice.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Si sus golpes empiezan a desarmarse o acortarse después de tres o cuatro pelotas, la velocidad actual todavía es suficiente reto.'
                  : 'If their swing starts to break down or get rushed after three or four shots, the current ball is already fast enough for now.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '2. Buen Equilibrio y Recuperación'
                  : '2. Good Balance and Footwork Recovery'}
              </h2>
              <p>
                {isEs
                  ? 'Una pelota más rápida exige leer antes y moverse mejor. Si un jugador golpea casi siempre estirado, cayéndose hacia atrás o fuera de balance, todavía no conviene acelerar la pelota. Los jugadores listos muestran:'
                  : 'A faster ball requires quicker reactions and better footwork. A player isn’t ready if they are constantly reaching, hitting off their back foot, or falling sideways. Ready players:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Llegan temprano al bote y se plantan bien antes de hacer el swing.'
                    : 'Get to the ball early and set a stable base before swinging.'}
                </li>
                <li>
                  {isEs
                    ? 'Mantienen la cabeza quieta y el centro de masa estable al golpear.'
                    : 'Keep their head still and center of mass balanced through contact.'}
                </li>
                <li>
                  {isEs
                    ? 'Recuperan rápido hacia el centro con un split-step o paso cruzado para el siguiente golpe.'
                    : 'Recover right away with a split step or crossover step for the next ball.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Si el jugador se ve siempre apurado o muy tenso, es señal de que todavía necesita más tiempo en su etapa actual.'
                  : 'If a player always looks rushed or tight, they still need more time with the slower ball.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '3. Jugar con Intención, No Solo Devolver'
                  : '3. Playing with Intention, Not Just Reacting'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando la pelota va demasiado rápido, toda la atención se va en lograr pegarle y la táctica desaparece. Cuando el golpe ya sale natural, el jugador empieza a resolver el punto:'
                  : 'When the ball moves too fast, all a player can do is try to make contact—tactics disappear. Once their strokes feel comfortable, they start making real decisions:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Apuntar a espacios abiertos en vez de devolver todo al centro.'
                    : 'Aiming for open court instead of hitting everything back down the middle.'}
                </li>
                <li>
                  {isEs
                    ? 'Armar jugadas simples, como pegar dos o tres pelotas cruzadas seguidas para abrir ángulo.'
                    : 'Building simple patterns, like hitting crosscourt to open up the other side.'}
                </li>
                <li>
                  {isEs
                    ? 'Leer temprano la pelota corta para atacar y subir a la red.'
                    : 'Recognizing short balls early and moving forward to finish at the net.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Si sus tiros parecen al azar o en apuro, seguir con una pelota de menor compresión le ayudará mucho más.'
                  : 'If their shot choices still look rushed or random, staying with a slower ball will help them learn faster.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '4. Soltura y Confianza en Cancha'
                  : '4. Relaxed Movement and Composure'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando un jugador está cómodo con la velocidad de la pelota, se nota enseguida en su postura y su ritmo:'
                  : 'When a player is comfortable with the pace of the ball, you can see it right away in how they move:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Hace el swing con la muñeca suelta y un movimiento fluido.'
                    : 'Swings with a loose wrist and smooth acceleration.'}
                </li>
                <li>
                  {isEs
                    ? 'Mantiene la calma entre puntos en lugar de frustrarse por cada fallo.'
                    : 'Stays calm between points instead of getting frustrated on every miss.'}
                </li>
                <li>
                  {isEs
                    ? 'Lee bien el bote y sabe dónde va a picar la pelota antes de llegar.'
                    : 'Reads the bounce cleanly and knows where the ball is going to land.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Apretar demasiado la raqueta, tensar los hombros o fallar muy seguido por mucho margen suele indicar que la pelota está yendo demasiado rápido.'
                  : 'Squeezing the grip too hard, tight shoulders, or wild misses usually mean the ball is still coming in too fast.'}
              </p>

              <div className="bg-[#f5f5f7] p-7 rounded-2xl my-9 border-l-4 border-[#1d1d1f]">
                <h3 className="text-lg font-semibold text-[#1d1d1f] mt-0 mb-2">
                  {isEs ? 'Una Regla Sencilla' : 'A Simple Rule of Thumb'}
                </h3>
                <ol className="list-decimal pl-6 space-y-2 text-base text-[#1d1d1f]">
                  <li>
                    {isEs
                      ? 'Si el jugador controla la pelota y decide hacia dónde va, está listo para subir de etapa.'
                      : 'If the player controls the ball and directs the rally, move up.'}
                  </li>
                  <li>
                    {isEs
                      ? 'Si la velocidad de la pelota controla al jugador y desarma su técnica, conviene quedarse en la etapa actual.'
                      : 'If the speed of the ball controls the player and breaks down their swing, stay where you are.'}
                  </li>
                </ol>
              </div>

              <div className="bg-[#0071e3]/6 p-6 rounded-2xl text-center font-semibold text-base sm:text-lg mt-10 border border-[#0071e3]/15 text-[#1d1d1f]">
                {isEs
                  ? 'La meta no es cambiar de pelota lo antes posible, sino construir golpes limpios y avanzar con bases firmes.'
                  : 'The goal isn’t to move up as fast as possible—it’s to build clean technique and progress with solid fundamentals.'}
              </div>
            </>
          )}

          {/* 4. IMPORTANCE OF REPETITION */}
          {article.id === 'importance-of-repetition' && (
            <>
              <p>
                {isEs
                  ? 'La repetición es una de las bases para mejorar, tanto en el deporte como en los estudios. Es a través de repetir bien las cosas que realmente se avanza.'
                  : 'Repetition is one of the main ways people improve, both in sports and in school. Real progress comes from doing the right things over and over.'}
              </p>
              <p>
                {isEs
                  ? 'Mucha gente cree que el éxito depende casi solo del talento natural. Pero la realidad es que mejorar requiere práctica constante hasta que una habilidad se vuelve natural. Ya sea aprender una fórmula de matemáticas o pulir un golpe de tenis, el proceso es el mismo.'
                  : 'A lot of people think success comes down to natural talent. In reality, steady practice is what turns a new skill into second nature. Whether you are learning a math formula or working on a tennis swing, it works the same way.'}
              </p>
              <p>
                {isEs
                  ? 'Estas son cuatro razones por las que la repetición marca tanta diferencia:'
                  : 'Here are four reasons repetition matters so much:'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? '1. Construye "Memoria Muscular"' : '1. It Builds Muscle Memory'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando pruebas un movimiento nuevo o estudias un tema por primera vez, tienes que concentrarte mucho porque tu cerebro está creando una conexión nueva. Con la repetición enfocada ocurre lo que se llama neuroplasticidad:'
                  : 'When you first try a new movement or study a new topic, it takes a lot of focus because your brain is building a new connection. With focused repetition, a process called neuroplasticity kicks in:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Las conexiones entre neuronas se hacen más fuertes.'
                    : 'The connections between neurons grow stronger.'}
                </li>
                <li>
                  {isEs
                    ? 'Esas rutas desarrollan una capa protectora llamada mielina, que hace que las señales viajen más rápido.'
                    : 'Those pathways build a protective coating called myelin, helping signals travel faster.'}
                </li>
              </ul>
              <p>
                {isEs
                  ? 'Con el tiempo, el movimiento deja de sentirse forzado y empieza a salir en automático.'
                  : 'Over time, the skill stops feeling forced and starts happening naturally.'}
              </p>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? '2. Libera la Mente para Pensar en Estrategia' : '2. It Frees Your Mind for Strategy'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando tus golpes salen solos, puedes concentrarte en el partido. Un jugador que ha repetido miles de veces su derecha no está pensando en el ángulo de la raqueta; puede enfocarse en:'
                  : "When your strokes feel automatic, you can focus on the match itself. A player who has hit thousands of groundstrokes doesn't have to think about their racket angle—they can focus on:"}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Ver dónde está parado el rival al otro lado de la red.'
                    : "Watching where their opponent is standing across the net."}
                </li>
                <li>
                  {isEs
                    ? 'Buscar espacios abiertos y armar el punto.'
                    : 'Finding open spaces and setting up the point.'}
                </li>
                <li>
                  {isEs
                    ? 'Tomar mejores decisiones cuando el marcador está apretado.'
                    : 'Making smarter decisions when the score gets tight.'}
                </li>
              </ul>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? '3. El Verdadero Progreso Ocurre Fuera de la Clase' : '3. Real Progress Happens Outside the Lesson'}
              </h2>
              <p>
                {isEs
                  ? 'Una hora de clase con un entrenador ayuda mucho, pero la mejora duradera viene de lo que haces por tu cuenta. Avanzar de verdad requiere:'
                  : 'An hour with a coach is valuable, but lasting improvement comes from what you do on your own. Real growth takes:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Llevar los ejercicios fuera de la clase y practicarlos solo.'
                    : 'Taking the drills from your lesson and practicing them on your own.'}
                </li>
                <li>
                  {isEs
                    ? 'Dedicarle repeticiones constantes durante la semana.'
                    : 'Putting in steady reps throughout the week.'}
                </li>
                <li>
                  {isEs
                    ? 'Sumar horas tranquilas de práctica, que es donde los hábitos realmente se quedan.'
                    : 'Spending quiet time practicing—that is where habits actually stick.'}
                </li>
              </ul>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? '4. Construye Confianza Real' : '4. It Builds Real Confidence'}
              </h2>
              <p>
                {isEs
                  ? 'Los nervios en un partido o en un examen suelen venir de la duda. La repetición cambia la duda por familiaridad. Cuando ya hiciste algo bien miles de veces:'
                  : 'Nerves in a match or an exam usually come from doubt. Repetition replaces doubt with familiarity. When you have done something well thousands of times:'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  {isEs
                    ? 'Confías en que tu cuerpo va a responder bajo presión.'
                    : 'You trust your body to come through under pressure.'}
                </li>
                <li>
                  {isEs
                    ? 'Te sientes más relajado y en control.'
                    : 'You feel calmer and more in control.'}
                </li>
                <li>
                  {isEs
                    ? 'Tu confianza crece porque sabes que ya lo has hecho antes.'
                    : 'Your confidence grows because you know you have done it before.'}
                </li>
              </ul>

              <div className="bg-[#f5f5f7] p-7 rounded-2xl my-9 border-l-4 border-[#1d1d1f]">
                <h3 className="text-lg font-semibold text-[#1d1d1f] mt-0 mb-2">
                  {isEs ? 'La Regla de la Buena Repetición' : 'Quality Still Matters'}
                </h3>
                <ol className="list-decimal pl-6 space-y-2 text-base text-[#1d1d1f]">
                  <li>
                    {isEs
                      ? 'Repetir sin prestar atención puede fijar malos hábitos.'
                      : 'Repeating a bad habit without paying attention just locks in the mistake.'}
                  </li>
                  <li>
                    {isEs
                      ? 'La práctica deliberada —repetir con enfoque y corregir detalles— es lo que realmente te hace mejorar.'
                      : 'Deliberate practice—combining lots of reps with focus and feedback—is what actually builds skill.'}
                  </li>
                </ol>
              </div>

              <div className="bg-[#0071e3]/6 p-6 rounded-2xl text-center font-semibold text-base sm:text-lg mt-10 border border-[#0071e3]/15 text-[#1d1d1f]">
                {isEs
                  ? 'No practicamos hasta que nos sale bien; practicamos hasta que nos cuesta hacerlo mal.'
                  : "Don't practice until you get it right—practice until you can't get it wrong."}
              </div>
            </>
          )}

          {/* 5. THE COLORS OF COMPETITION (with exact original SVG court charts, bounce chart, and 3 YouTube videos) */}
          {article.id === 'color-of-competition' && (
            <>
              <p>
                {isEs
                  ? 'Si nunca has visto un torneo juvenil de cerca, puede parecer un poco confuso. En una cancha los niños juegan en un espacio pequeño con pelotas grandes de espuma; en otra usan la cancha completa con pelotas que llevan un punto verde.'
                  : 'If you have never watched a junior tournament up close, it can look a bit confusing. On one court, kids are playing on a short court with big foam balls. On the next court, they are on a full court using balls with a green dot.'}
              </p>
              <p>
                {isEs
                  ? 'A este sistema se le conoce como progresión por colores. El error más común entre padres es pensar que estas etapas son una cuenta regresiva por edad: creer que apenas un niño cumple ciertos años, ya tiene que pasar a una pelota más rápida.'
                  : 'This system is known as the youth progression pathway. A common mistake among parents is treating these stages like a birthday countdown—assuming that as soon as a kid hits a certain age, they have to move up to a faster ball.'}
              </p>
              <p>
                {isEs ? (
                  <>
                    Como comentamos en{' '}
                    <button
                      onClick={() => onSelectArticle('slower-tennis-balls')}
                      className="text-[#0051FF] font-medium hover:underline cursor-pointer inline"
                    >
                      Por Qué las Pelotas de Tenis Más Lentas No Son Solo para Niños
                    </button>
                    , el tamaño de la cancha y la velocidad de la pelota deben depender del nivel del jugador, no del calendario. Apurar el cambio antes de que el jugador tenga control solo desarma su técnica y su confianza.
                  </>
                ) : (
                  <>
                    As we covered in{' '}
                    <button
                      onClick={() => onSelectArticle('slower-tennis-balls')}
                      className="text-[#0051FF] font-medium hover:underline cursor-pointer inline"
                    >
                      Why Slower Tennis Balls Are Not Just for Kids
                    </button>
                    , court size and ball speed should match a player’s skill, not their age. Moving a player up before they are ready breaks down both their strokes and their decision-making.
                  </>
                )}
              </p>
              <p>
                {isEs
                  ? 'Así es como funcionan las tres etapas principales —Roja, Naranja y Verde— y qué desarrolla cada una:'
                  : 'Here is how the three main color stages—Red, Orange, and Green—actually work and what each one teaches:'}
              </p>

              {/* Red Stage */}
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '1. Etapa Roja: Aprender a Seguir la Pelota'
                  : '1. The Red Stage: Learning to Track the Ball'}
              </h2>
              <p>
                {isEs
                  ? 'Todo empieza en la cancha roja. Aquí todo está reducido para jugadores más pequeños o principiantes. La idea es aprender a leer el bote, moverse con control y hacer buen contacto sin sentirse superado por la velocidad.'
                  : 'Everything starts on the Red Court. The space and equipment are scaled down for smaller players and beginners. The goal is to build ball tracking, basic footwork, and clean contact without feeling rushed.'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>{isEs ? 'Tamaño de la Cancha:' : 'Court Size:'}</strong>{' '}
                  {isEs
                    ? 'Se arma a lo ancho de una cancha normal y mide 36 pies de largo por 18 pies de ancho. La red se baja a 33 pulgadas (2 pies, 9 pulgadas) en el centro.'
                    : 'Set up across the width of a regular court, measuring 36 feet long by 18 feet wide, with the net lowered to 33 inches (2 feet, 9 inches) in the middle.'}
                </li>
                <li>
                  <strong>{isEs ? 'La Pelota:' : 'The Ball:'}</strong>{' '}
                  {isEs
                    ? 'Las pelotas rojas son más grandes y están hechas de espuma o fieltro suave. Viajan alrededor de un 75% más lento que una amarilla y pican mucho más bajo, justo en la zona cómoda de golpeo.'
                    : 'Red balls are larger and made of foam or low-compression felt. They travel about 75% slower than a yellow ball and bounce much lower, keeping the ball in a comfortable strike zone.'}
                </li>
              </ul>

              {/* Red Stage Videos */}
              <div className="relative w-full pb-[56.25%] h-0 overflow-hidden rounded-2xl my-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-[#f5f5f7]">
                <iframe
                  title="Red Stage Video 1"
                  src="https://www.youtube.com/embed/eQ4BvpRZN-I"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="relative w-full pb-[56.25%] h-0 overflow-hidden rounded-2xl my-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-[#f5f5f7]">
                <iframe
                  title="Red Stage Video 2"
                  src="https://www.youtube.com/embed/KPU3WYp7aNA"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Orange Stage */}
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '2. Etapa Naranja: Más Cancha y Más Movimiento'
                  : '2. The Orange Stage: More Space and Movement'}
              </h2>
              <p>
                {isEs
                  ? 'Cuando el jugador ya puede sostener peloteos profundos y moverse con equilibrio, pasa a la cancha naranja. Esta etapa sirve de puente: exige cubrir más terreno hacia los lados y empezar a usar ángulos.'
                  : 'Once a player can hold steady rallies and move with balance, they move up to Orange. This stage is a bridge—it asks players to cover more side-to-side court and start using angles.'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>{isEs ? 'Tamaño de la Cancha:' : 'Court Size:'}</strong>{' '}
                  {isEs
                    ? 'Crece a 60 pies de largo por 21 pies de ancho en individuales (27 pies en dobles). La red ya está a la altura reglamentaria de 3 pies en el centro.'
                    : 'Expands to 60 feet long by 21 feet wide for singles (27 feet for doubles). The net is now at the standard 3-foot height in the center.'}
                </li>
                <li>
                  <strong>{isEs ? 'La Pelota:' : 'The Ball:'}</strong>{' '}
                  {isEs
                    ? 'Tiene el mismo tamaño que una pelota amarilla, pero viaja un 50% más lento. Su bote es más vivo que el de la roja, así que obliga a anticipar antes y mover los pies más rápido.'
                    : 'Same size as a yellow ball, but 50% slower. It bounces faster and longer than a red ball, so players have to read the shot earlier and move quicker.'}
                </li>
              </ul>

              <div className="relative w-full pb-[56.25%] h-0 overflow-hidden rounded-2xl my-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-[#f5f5f7]">
                <iframe
                  title="Orange Stage Video"
                  src="https://www.youtube.com/embed/2L1WpV0xPws"
                  className="absolute top-0 left-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Green Stage */}
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? '3. Etapa Verde: Cancha Completa, Ritmo Controlado'
                  : '3. The Green Stage: Full Court, Controlled Pace'}
              </h2>
              <p>
                {isEs
                  ? 'La pelota de punto verde es el último paso antes de la amarilla estándar. Ya se juega en la cancha completa de adultos, pero con una pelota un poco más lenta para que el jugador siga jugando con intención y buena técnica.'
                  : 'Green Dot is the last step before standard yellow balls. Players are now on the full adult court, but the slightly slower ball lets them keep playing smart, aggressive tennis.'}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>{isEs ? 'Tamaño de la Cancha:' : 'Court Size:'}</strong>{' '}
                  {isEs
                    ? 'Cancha reglamentaria completa: 78 pies de largo por 27 pies de ancho en individuales (36 pies en dobles), con red estándar de 3 pies.'
                    : 'Full regulation court: 78 feet long by 27 feet wide for singles (36 feet for doubles), with a standard 3-foot net.'}
                </li>
                <li>
                  <strong>{isEs ? 'La Pelota:' : 'The Ball:'}</strong>{' '}
                  {isEs
                    ? 'Tiene el mismo tamaño que la amarilla pero cerca del 75% de su presión, por lo que viaja un 25% más lento. Eso evita que la pelota pique demasiado alto sobre los hombros y permite entrar a golpear al subir.'
                    : 'Standard size with about 75% of the pressure of a yellow ball, making it roughly 25% slower. That keeps the bounce out of shoulder height so developing players can step in and take the ball on the rise.'}
                </li>
              </ul>

              {/* DIAGRAM 1: PLAY GRID BOUNDARIES (Exact Original 3-Column Chart) */}
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs
                  ? 'Comparación de Tamaños de Cancha'
                  : 'Comparing Court Sizes'}
              </h2>
              <p>
                {isEs
                  ? 'Para ver cuánta cancha cubre un jugador en cada etapa, aquí tienes la comparación basada en las medidas oficiales de la ITF:'
                  : 'To see how much court a player has to cover at each stage, here is a side-by-side comparison based on official ITF measurements:'}
              </p>

              <div className="bg-[#f5f5f7] border border-[#e5e5e7] rounded-[20px] p-5 sm:p-6 my-9">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {/* RED COLUMN */}
                  <div className="bg-white rounded-[14px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col text-center">
                    <div className="py-3 px-2 bg-[#d9383a] text-white font-bold text-base tracking-wide">
                      {isEs ? 'Roja' : 'Red'}
                    </div>
                    <div className="py-5 px-3 bg-[#fafafa] border-b border-[#f0f0f2] flex justify-center items-center">
                      <svg width="156" height="72" viewBox="0 0 156 72" className="max-w-full h-auto">
                        <rect width="156" height="72" fill="#41935c" />
                        <rect x="36" y="0" width="42" height="72" fill="rgba(217, 56, 58, 0.6)" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,1" />
                        <rect x="0" y="0" width="156" height="72" fill="none" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="9" x2="156" y2="9" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="63" x2="156" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="9" x2="36" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="120" y1="9" x2="120" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="36" x2="120" y2="36" stroke="#ffffff" strokeWidth="1" />
                        <line x1="78" y1="0" x2="78" y2="72" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-3.5">
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Tamaño de Cancha' : 'Court Size'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          36&apos; &times; 18&apos;
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Altura de Red' : 'Net Height'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          {isEs ? '2\'9" Centro' : '2\'9" Center'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ORANGE COLUMN */}
                  <div className="bg-white rounded-[14px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col text-center">
                    <div className="py-3 px-2 bg-[#f28d35] text-white font-bold text-base tracking-wide">
                      {isEs ? 'Naranja' : 'Orange'}
                    </div>
                    <div className="py-5 px-3 bg-[#fafafa] border-b border-[#f0f0f2] flex justify-center items-center">
                      <svg width="156" height="72" viewBox="0 0 156 72" className="max-w-full h-auto">
                        <rect width="156" height="72" fill="#41935c" />
                        <rect x="18" y="9" width="120" height="54" fill="rgba(242, 141, 53, 0.6)" stroke="#ffffff" strokeWidth="1" strokeDasharray="2,1" />
                        <rect x="0" y="0" width="156" height="72" fill="none" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="9" x2="156" y2="9" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="63" x2="156" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="9" x2="36" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="120" y1="9" x2="120" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="36" x2="120" y2="36" stroke="#ffffff" strokeWidth="1" />
                        <line x1="78" y1="0" x2="78" y2="72" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-3.5">
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Tamaño de Cancha' : 'Court Size'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          60&apos; &times; 21&apos;
                          <span className="block text-xs font-normal text-[#6e6e73]">
                            (60&apos; &times; 27&apos; {isEs ? 'Dobles' : 'Doubles'})
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Altura de Red' : 'Net Height'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          {isEs ? '3\' Centro' : '3\' Center'}
                          <span className="block text-xs font-normal text-[#6e6e73]">
                            {isEs ? '3\'6" en Postes' : '3\'6" at Posts'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* GREEN COLUMN */}
                  <div className="bg-white rounded-[14px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] flex flex-col text-center">
                    <div className="py-3 px-2 bg-[#5cb85c] text-white font-bold text-base tracking-wide">
                      {isEs ? 'Verde' : 'Green'}
                    </div>
                    <div className="py-5 px-3 bg-[#fafafa] border-b border-[#f0f0f2] flex justify-center items-center">
                      <svg width="156" height="72" viewBox="0 0 156 72" className="max-w-full h-auto">
                        <rect width="156" height="72" fill="#41935c" />
                        <rect x="0" y="9" width="156" height="54" fill="rgba(92, 184, 92, 0.5)" stroke="#ffffff" strokeWidth="1" />
                        <rect x="0" y="0" width="156" height="72" fill="none" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="9" x2="156" y2="9" stroke="#ffffff" strokeWidth="1" />
                        <line x1="0" y1="63" x2="156" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="9" x2="36" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="120" y1="9" x2="120" y2="63" stroke="#ffffff" strokeWidth="1" />
                        <line x1="36" y1="36" x2="120" y2="36" stroke="#ffffff" strokeWidth="1" />
                        <line x1="78" y1="0" x2="78" y2="72" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-3.5">
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Tamaño de Cancha' : 'Court Size'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          78&apos; &times; 27&apos;
                          <span className="block text-xs font-normal text-[#6e6e73]">
                            (78&apos; &times; 36&apos; {isEs ? 'Dobles' : 'Doubles'})
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#86868b] font-semibold mb-1">
                          {isEs ? 'Altura de Red' : 'Net Height'}
                        </div>
                        <div className="text-[0.95rem] font-semibold text-[#1d1d1f] font-mono-tabular">
                          {isEs ? '3\' Centro' : '3\' Center'}
                          <span className="block text-xs font-normal text-[#6e6e73]">
                            {isEs ? '3\'6" en Postes' : '3\'6" at Posts'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-xs sm:text-sm text-[#6e6e73] mt-4 font-medium leading-relaxed">
                  {isEs
                    ? 'Figura 1.0: Comparación de las tres etapas sobre una cancha reglamentaria. Punto Verde y Amarilla usan exactamente la misma cancha completa.'
                    : 'Figure 1.0: How each stage fits on a standard court. Green Dot and Standard Yellow use the exact same full-court lines.'}
                </div>
              </div>

              {/* DIAGRAM 2: BALL BOUNCE CHART (Exact Original Rebound Arcs & Nodes) */}
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] pt-4">
                {isEs ? 'Cómo Cambia la Altura del Bote' : 'How Bounce Height Changes'}
              </h2>
              <p>
                {isEs
                  ? 'Una pelota más lenta no solo viaja más despacio: también pica más bajo, lo que permite golpear en la zona ideal en vez de alcanzar pelotas por encima del hombro:'
                  : "A slower ball doesn't just travel slower—it also bounces lower, so players can hit in a comfortable strike zone instead of reaching over their shoulders:"}
              </p>

              <div className="my-8 bg-[#f5f5f7] border border-[#e5e5e7] rounded-[20px] p-5 sm:p-6">
                <div className="h-[220px] flex justify-around items-end border-b-[3px] border-[#1d1d1f] pb-2 relative mt-4">
                  {/* Red Bounce */}
                  <div className="flex flex-col items-center w-[55px] sm:w-[70px] h-full justify-end relative z-10">
                    <div className="absolute bottom-0 w-[40px] h-[56px] rounded-t-[100px] border-2 border-dashed border-[#d2d2d7] border-b-0" />
                    <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[0.65rem] font-bold text-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] absolute bg-[#ff3b30] bottom-[45px]">
                      R
                    </div>
                  </div>
                  {/* Orange Bounce */}
                  <div className="flex flex-col items-center w-[55px] sm:w-[70px] h-full justify-end relative z-10">
                    <div className="absolute bottom-0 w-[40px] h-[106px] rounded-t-[100px] border-2 border-dashed border-[#d2d2d7] border-b-0" />
                    <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[0.65rem] font-bold text-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] absolute bg-[#ff9500] bottom-[95px]">
                      O
                    </div>
                  </div>
                  {/* Green Bounce */}
                  <div className="flex flex-col items-center w-[55px] sm:w-[70px] h-full justify-end relative z-10">
                    <div className="absolute bottom-0 w-[40px] h-[156px] rounded-t-[100px] border-2 border-dashed border-[#d2d2d7] border-b-0" />
                    <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[0.65rem] font-bold text-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] absolute bg-[#34c759] border-2 border-white bottom-[145px]">
                      G
                    </div>
                  </div>
                  {/* Yellow Bounce */}
                  <div className="flex flex-col items-center w-[55px] sm:w-[70px] h-full justify-end relative z-10">
                    <div className="absolute bottom-0 w-[40px] h-[206px] rounded-t-[100px] border-2 border-dashed border-[#d2d2d7] border-b-0" />
                    <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[0.65rem] font-bold text-[#1d1d1f] shadow-[0_4px_8px_rgba(0,0,0,0.15)] absolute bg-[#d4f900] bottom-[195px]">
                      Y
                    </div>
                  </div>
                </div>

                <div className="flex justify-around mt-3 text-center font-mono-tabular">
                  <div className="w-[55px] sm:w-[70px] text-xs sm:text-sm font-semibold text-[#ff3b30]">
                    {isEs ? 'Roja' : 'Red'}
                    <span className="block text-[11px] font-normal">~25% {isEs ? 'Alt' : 'Ht'}</span>
                  </div>
                  <div className="w-[55px] sm:w-[70px] text-xs sm:text-sm font-semibold text-[#ff9500]">
                    {isEs ? 'Naranja' : 'Orange'}
                    <span className="block text-[11px] font-normal">~50% {isEs ? 'Alt' : 'Ht'}</span>
                  </div>
                  <div className="w-[55px] sm:w-[70px] text-xs sm:text-sm font-semibold text-[#34c759]">
                    {isEs ? 'Verde' : 'Green'}
                    <span className="block text-[11px] font-normal">~75% {isEs ? 'Alt' : 'Ht'}</span>
                  </div>
                  <div className="w-[55px] sm:w-[70px] text-xs sm:text-sm font-semibold text-[#7a9600]">
                    {isEs ? 'Amarilla' : 'Yellow'}
                    <span className="block text-[11px] font-normal">100% {isEs ? 'Alt' : 'Ht'}</span>
                  </div>
                </div>

                <div className="text-center text-xs sm:text-sm text-[#6e6e73] mt-4 font-medium leading-relaxed">
                  {isEs
                    ? 'Figura 2.0: Altura aproximada de bote de cada pelota en comparación con la pelota amarilla estándar.'
                    : 'Figure 2.0: Approximate bounce height of each ball compared to a standard yellow ball.'}
                </div>
              </div>

              <div className="bg-[#f5f5f7] p-7 rounded-2xl my-9 border-l-4 border-[#1d1d1f]">
                <h3 className="text-lg font-semibold text-[#1d1d1f] mt-0 mb-2">
                  {isEs ? 'La Regla Principal' : 'The Main Takeaway'}
                </h3>
                <p className="m-0 text-base text-[#1d1d1f]">
                  {isEs
                    ? 'Si pasas a un jugador demasiado pronto a una cancha más grande o a una pelota más rápida, empieza a jugar apurado: acorta el swing, pierde el ritmo y deja de pensar en táctica. Subir de etapa debe ganarse con control y comodidad, nunca solo por la edad.'
                    : 'Move a player up to a bigger court or faster ball too soon and they start rushing—their swing gets shorter, their timing slips, and tactics go out the window. Moving up should be earned through control, not age.'}
                </p>
              </div>

              <div className="bg-[#0071e3]/6 p-6 rounded-2xl text-center font-semibold text-base sm:text-lg mt-10 border border-[#0071e3]/15 text-[#1d1d1f]">
                {isEs
                  ? 'El objetivo de estas etapas es formar jugadores que se muevan bien y piensen el punto, no jugadores apurados tratando de alcanzar la pelota.'
                  : 'The point of these stages is to build players who move well and think through points—not rushed hitters chasing the ball.'}
              </div>
            </>
          )}

          {/* References Section */}
          <footer className="mt-14 pt-6 border-t border-[#d2d2d7]">
            <h3 className="text-sm font-semibold text-[#86868b] tracking-wider mb-3">
              {t.referencesHeading}
            </h3>
            <ul className="space-y-3 text-sm text-[#6e6e73] list-none pl-0">
              {article.references.map((ref, idx) => (
                <li key={idx} className="leading-relaxed">
                  <strong className="text-[#1d1d1f]">{ref.authors}</strong>{' '}
                  {ref.year && <span>({ref.year}). </span>}
                  <em>{ref.title}</em> {ref.publication}
                </li>
              ))}
            </ul>
          </footer>

          {/* Previous / Next Article Navigation */}
          {(prevArticle || nextArticle) && (
            <ScrollReveal duration={900}>
              <nav
                aria-label={t.continueReading}
                className="mt-12 pt-8 border-t border-[#E2E2DC]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A6065] mb-4">
                  {t.continueReading}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prevArticle ? (
                    <button
                      onClick={() => onSelectArticle(prevArticle.id)}
                      className="group text-left p-4 bg-[#F4F4F0] hover:bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-all cursor-pointer"
                    >
                      <div className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#0051FF] mb-1.5">
                        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                        <span>{t.previousArticle}</span>
                      </div>
                      <div className="font-serif text-base text-[#111315] group-hover:text-[#0051FF] transition-colors leading-snug">
                        {prevArticle.title[lang]}
                      </div>
                    </button>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {nextArticle && (
                    <button
                      onClick={() => onSelectArticle(nextArticle.id)}
                      className="group text-left sm:text-right p-4 bg-[#F4F4F0] hover:bg-white border border-[#E2E2DC] hover:border-[#0051FF] transition-all cursor-pointer"
                    >
                      <div className="inline-flex items-center sm:justify-end gap-1 font-mono text-[11px] uppercase tracking-wider text-[#0051FF] mb-1.5">
                        <span>{t.nextArticle}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="font-serif text-base text-[#111315] group-hover:text-[#0051FF] transition-colors leading-snug">
                        {nextArticle.title[lang]}
                      </div>
                    </button>
                  )}
                </div>
              </nav>
            </ScrollReveal>
          )}
        </section>
      </div>
      </div>
    </div>
  );
};
