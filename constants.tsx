import React from 'react';
import { BookData, TimelineEvent, SectionData, Section } from './types';
import { Book, Scroll, Scale, History, Library, HelpCircle, BookOpen, AlertCircle, Flame, Cross, Shield } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'intro', label: 'Introducción', icon: <HelpCircle size={22} /> },
  { id: 'canon', label: 'El Canon', icon: <Scale size={22} /> },
  { id: 'history', label: 'Historia', icon: <History size={22} /> },
  { id: 'books', label: 'Los Libros', icon: <Library size={22} /> },
  { id: 'theology', label: 'Perspectiva', icon: <Scroll size={22} /> },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "Siglo II a.C.",
    title: "Origen (La Septuaginta)",
    description: "Escritos mayormente en la diáspora judía (Alejandría). Contexto de helenización.",
    details: "Durante el período helenístico, muchos judíos vivían fuera de Palestina y hablaban griego. En Alejandría, se tradujeron las escrituras hebreas al griego (la Septuaginta o LXX). Esta versión incluía libros que no estaban en la colección hebrea original, buscando conectar la fe judía con la cultura griega circundante.",
    imageUrl: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/91731068-cbae-41d3-9bed-40e274448cb6_rw_1920.jpg?h=e6a0a7f5ad69d3231406e438d8123a1b"
  },
  {
    year: "90 d.C.",
    title: "Concilio de Jamnia",
    description: "Rabinos excluyen estos libros del canon hebreo por fecha tardía y lengua griega.",
    details: "Tras la destrucción del Templo en el año 70 d.C., el judaísmo rabínico buscó unificarse. En Jamnia (Yavne), se establecieron criterios estrictos para las escrituras: debían estar escritas en hebreo, ser antiguas (antes de Esdras) y conformarse a la Torá. Los libros griegos (apócrifos) no cumplieron estos requisitos.",
    imageUrl: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/60ae74a5-542a-4748-8b71-8c65a4a1f9d2_rw_1920.jpg?h=816913f8b85f82e4a731d2f27c2e1aed"
  },
  {
    year: "405 d.C.",
    title: "La Vulgata Latina",
    description: "Jerónimo los traduce pero advierte que no son canónicos. Agustín defiende su uso.",
    details: "Jerónimo, al traducir la Biblia al latín (la Vulgata), notó la discrepancia entre los textos hebreos y griegos. Escribió el 'Prologus Galeatus' donde distinguía entre 'libros canónicos' y 'libros eclesiásticos' (útiles para edificación pero no para doctrina). Sin embargo, la iglesia occidental, influenciada por Agustín de Hipona, siguió usándolos.",
    imageUrl: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/732b152e-d000-469f-838d-2377ad33a558_rw_1920.jpg?h=d8f476e76e2543c5b53b4b8c01fca4a0"
  },
  {
    year: "1534",
    title: "Reforma Protestante",
    description: "Lutero los separa en una sección apéndice: 'Útiles de leer, pero no Sagrada Escritura'.",
    details: "Martín Lutero, en su traducción alemana de la Biblia, agrupó estos libros en una sección separada entre el AT y el NT. Argumentó que no tenían la misma autoridad que las escrituras hebreas, especialmente porque contenían doctrinas (como el purgatorio) que contradecían su teología de la justificación por la fe.",
    imageUrl: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/facf1d8a-a3e4-4824-8265-af1bb809ea41_rw_1920.jpg?h=e6d8dd376e10a8469a9ae7662833ed9a"
  },
  {
    year: "1546",
    title: "Concilio de Trento",
    description: "Respuesta Católica: Se definen dogmáticamente como 'Deuterocanónicos' e inspirados.",
    details: "Como reacción a la Reforma Protestante, la Iglesia Católica convocó el Concilio de Trento. Allí se afirmó dogmáticamente que la lista de libros de la Vulgata, incluidos los apócrifos, era sagrada y canónica. Se acuñó el término 'Deuterocanónicos' (del segundo canon) para indicar que su aceptación fue posterior, pero su autoridad igual.",
    imageUrl: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/7c6de915-309e-49c0-8135-c6f39875d0b4_rw_1920.jpg?h=fa41db3a85605428fa26959f8c32d244"
  }
];

export const BOOKS_DATA: BookData[] = [
  {
    id: '1-esdras',
    title: '1 Esdras',
    category: 'Historia',
    date: '> 150 a.C.',
    summary: 'Relato histórico paralelo a Crónicas sobre la reconstrucción del templo.',
    details: ['Basado en 2 Crónicas.', 'Historia de Zorobabel.', 'Popularidad de Esdras.']
  },
  {
    id: '2-esdras',
    title: '2 Esdras',
    category: 'Profecía',
    date: 'Siglo I d.C.',
    summary: 'Visiones apocalípticas sobre el sufrimiento y el fin de los tiempos.',
    details: ['7 Visiones.', 'Problema del mal (Teodicea).', 'Adiciones cristianas posteriores.']
  },
  {
    id: 'tobit',
    title: 'Tobías',
    category: 'Historia',
    date: 'Siglo II a.C.',
    summary: 'Novela piadosa sobre la fidelidad familiar y la ayuda angélica.',
    details: ['Ángel Rafael.', 'Curación de la ceguera.', 'Importancia de la limosna.']
  },
  {
    id: 'judit',
    title: 'Judit',
    category: 'Historia',
    date: '~100 a.C.',
    summary: 'Heroína judía que salva a su pueblo decapitando al general enemigo.',
    details: ['Feminismo bíblico.', 'Inexactitudes históricas intencionales.', 'Teología de la liberación.']
  },
  {
    id: 'ester',
    title: 'Adiciones a Ester',
    category: 'Adición',
    date: 'Siglo II a.C.',
    summary: 'Pasajes añadidos para "teologizar" el libro secular de Ester.',
    details: ['Oraciones de Ester y Mardoqueo.', 'Mención explícita de Dios.', 'Sueños proféticos.']
  },
  {
    id: 'sabiduria',
    title: 'Sabiduría',
    category: 'Sabiduría',
    date: '50 a.C.',
    summary: 'Fusión de teología judía con filosofía griega.',
    details: ['Inmortalidad del alma.', 'Personificación de la Sabiduría.', 'Crítica a la idolatría.']
  },
  {
    id: 'eclesiastico',
    title: 'Eclesiástico',
    category: 'Sabiduría',
    date: '180 a.C.',
    summary: 'Manual de conducta ética y vida práctica.',
    details: ['Autor: Ben Sirac.', 'Consejos sobre familia y amigos.', 'Elogio de los padres antiguos.']
  },
  {
    id: 'baruc',
    title: 'Baruc',
    category: 'Profecía',
    date: 'N/A',
    summary: 'Oraciones de confesión y esperanza de restauración.',
    details: ['Secretario de Jeremías.', 'Liturgia de penitencia.', 'Poema de sabiduría.']
  },
  {
    id: 'macabeos-1',
    title: '1 Macabeos',
    category: 'Historia',
    date: '100 a.C.',
    summary: 'Crónica histórica precisa de la revuelta Macabea.',
    details: ['Hanukkah.', 'Guerras de independencia.', 'Valor histórico alto.']
  },
  {
    id: 'macabeos-2',
    title: '2 Macabeos',
    category: 'Historia',
    date: '124 a.C.',
    summary: 'Interpretación teológica y milagrosa de la revuelta.',
    details: ['Martirio de la madre y 7 hijos.', 'Oración por muertos.', 'Creación ex-nihilo.']
  }
];

// --- CONTENT STRUCTURE FOR SLIDES ---

export const SECTION_CONTENT: Record<string, SectionData> = {
  [Section.INTRO]: {
    id: Section.INTRO,
    title: "Introducción General",
    slides: [
      {
        id: 'intro-1',
        title: 'Bienvenido al Curso',
        content: (
          <div className="text-center space-y-6">
            <h3 className="text-3xl font-serif text-scholar-900">Los Libros "Ocultos"</h3>
            <p className="text-xl text-slate-600">
              Existe un grupo de libros escritos entre el Antiguo y el Nuevo Testamento que han causado controversia por casi 2000 años.
            </p>
            <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 inline-block">
              <p className="font-bold text-royal-600">¿Son Palabra de Dios o solo literatura histórica?</p>
            </div>
          </div>
        )
      },
      {
        id: 'intro-2',
        title: 'Definición',
        content: (
          <div className="space-y-4">
            <div className="flex gap-4 items-start bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-scholar-100 p-3 rounded-full"><HelpCircle className="text-scholar-700"/></div>
              <div>
                <h4 className="font-bold text-lg">Etimología</h4>
                <p>La palabra <strong>Apócrifo</strong> viene del griego <em>apokryphos</em>, que significa "oculto" o "escondido".</p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-scholar-100 p-3 rounded-full"><BookOpen className="text-scholar-700"/></div>
              <div>
                <h4 className="font-bold text-lg">El Grupo</h4>
                <p>Son aproximadamente 14 o 15 libros (dependiendo la tradición) que aparecen en la Biblia Griega (Septuaginta) pero no en la Biblia Hebrea.</p>
              </div>
            </div>
          </div>
        )
      }
    ],
    quiz: [
      {
        id: 1,
        question: "¿Qué significa literalmente 'Apócrifo'?",
        options: ["Falso", "Oculto o Escondido", "Sagrado", "Griego"],
        correctIndex: 1
      }
    ]
  },
  [Section.CANON]: {
    id: Section.CANON,
    title: "El Conflicto del Canon",
    slides: [
      {
        id: 'canon-1',
        title: 'Dos Tradiciones',
        content: (
          <div>
             <p className="mb-6 text-lg">El problema surge porque la iglesia primitiva usaba dos versiones del Antiguo Testamento:</p>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-500">
                  <h4 className="font-bold">Canon Palestino (Hebreo)</h4>
                  <p className="text-sm mt-2">Más estricto. Solo libros escritos en hebreo y antes de Esdras. <strong>Excluye</strong> los apócrifos.</p>
                </div>
                <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-500">
                  <h4 className="font-bold">Canon Alejandrino (Griego)</h4>
                  <p className="text-sm mt-2">Usado por judíos en la diáspora. Incluía libros religiosos más recientes. <strong>Incluye</strong> los apócrifos.</p>
                </div>
             </div>
          </div>
        )
      },
      {
        id: 'canon-hebreo-detail',
        title: 'El Canon Hebreo (Tanaj)',
        content: (
          <div className="space-y-4">
            <div className="h-48 w-full rounded-lg overflow-hidden relative shadow-md group">
              <img 
                src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/0506436b-54de-475c-a51e-88574bfd9b71_rw_1200.jpg?h=692f923ccb30f046fd3a904f3fec52ca" 
                alt="Rollos de la Torá"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-4 w-full">
                <span className="text-white text-sm font-bold uppercase tracking-wider">La Tradición Estricta</span>
              </div>
            </div>
            <div className="text-base text-slate-700 space-y-3">
               <p>Este canon fue consolidado definitivamente por los rabinos (Concilio de Jamnia, s. I d.C.). Se conoce como <strong>Tanaj</strong> y divide las escrituras en tres:</p>
               <ul className="list-disc pl-5 space-y-1 bg-blue-50 p-3 rounded-lg border border-blue-100 text-sm sm:text-base">
                  <li><strong>Torá</strong> (La Ley de Moisés)</li>
                  <li><strong>Nevi'im</strong> (Los Profetas)</li>
                  <li><strong>Ketuvim</strong> (Los Escritos)</li>
               </ul>
               <div className="flex items-start gap-2 mt-2">
                 <AlertCircle size={18} className="text-blue-600 mt-1 shrink-0" />
                 <p className="text-sm italic text-slate-600"><strong>Criterio clave:</strong> Creían que la profecía cesó con Malaquías (400 a.C.). Todo lo escrito después era literatura, no Escritura.</p>
               </div>
            </div>
          </div>
        )
      },
      {
        id: 'canon-griego-detail',
        title: 'El Canon Alejandrino (LXX)',
        content: (
          <div className="space-y-4">
             <div className="h-48 w-full rounded-lg overflow-hidden relative shadow-md group">
              <img 
                src="https://biteproject.com/wp-content/uploads/2020/08/que-es-la-septuaginta.jpg" 
                alt="Manuscritos Antiguos"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
               <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-4 w-full">
                <span className="text-white text-sm font-bold uppercase tracking-wider">La Septuaginta</span>
              </div>
            </div>
            <div className="text-base text-slate-700 space-y-3">
               <p>En Alejandría (Egipto), la gran comunidad judía que no hablaba hebreo tradujo sus escrituras al griego koiné (250-100 a.C.). Esta versión se llamó la <strong>Septuaginta (LXX)</strong>.</p>
               <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                 <h4 className="font-bold text-orange-800 text-sm mb-1 uppercase">Una Biblioteca Abierta</h4>
                 <p className="text-sm text-orange-900/80">A diferencia de Palestina, aquí se incorporaron libros religiosos escritos en el periodo intertestamentario (Macabeos, Sabiduría, etc.) sin distinción estricta.</p>
               </div>
               <p className="text-sm font-medium border-l-4 border-royal-500 pl-3 py-1">
                 Importancia: Esta fue la Biblia que usaron los Apóstoles y la Iglesia Primitiva para evangelizar al mundo griego.
               </p>
            </div>
          </div>
        )
      },
      {
        id: 'canon-2',
        title: 'Perspectiva Protestante',
        content: (
          <ul className="space-y-3 list-disc pl-5">
             <li>Siguen el Canon Hebreo.</li>
             <li>Rechazan los apócrifos como inspirados por contener errores históricos y doctrinas no apoyadas por el resto de la Biblia.</li>
             <li>Lutero dijo: "Son buenos y útiles para leer", pero no para establecer doctrina.</li>
          </ul>
        )
      },
      {
        id: 'canon-3',
        title: 'Perspectiva Católica',
        content: (
          <ul className="space-y-3 list-disc pl-5">
             <li>Siguen la tradición de la Vulgata Latina y la Septuaginta.</li>
             <li>Los llaman <strong>Deuterocanónicos</strong> (del segundo canon).</li>
             <li>El Concilio de Trento (1546) declaró anatema a quien no los acepte como sagrados.</li>
          </ul>
        )
      }
    ],
    quiz: [
      {
        id: 2,
        question: "¿Cómo llama la Iglesia Católica a estos libros?",
        options: ["Apócrifos", "Pseudepígrafos", "Deuterocanónicos", "Canon Externo"],
        correctIndex: 2
      }
    ]
  },
  [Section.THEOLOGY]: {
    id: Section.THEOLOGY,
    title: "Teología y Controversia",
    slides: [
      {
        id: 'theo-intro',
        title: 'Introducción Teológica',
        content: (
          <div className="space-y-4">
            <p className="text-lg">
              La principal razón por la cual los reformadores (y las iglesias protestantes hoy) no aceptan estos libros no es solo histórica, sino <strong>doctrinal</strong>.
            </p>
            <div className="bg-scholar-50 p-5 rounded-lg border-l-4 border-scholar-800">
              <p className="italic text-slate-700">
                "Toda la Escritura es inspirada por Dios y útil para enseñar, para reprender, para corregir..." (2 Timoteo 3:16)
              </p>
            </div>
            <p>
              Los protestantes argumentan que los apócrifos contienen enseñanzas que contradicen directamente al resto de las Escrituras canónicas (los 66 libros). Analizaremos 3 ejemplos clave.
            </p>
          </div>
        )
      },
      {
        id: 'theo-purgatorio',
        title: '1. Oración por los Muertos',
        content: (
          <div className="space-y-6">
            {/* The Problem */}
            <div className="bg-red-50 p-5 rounded-xl border border-red-100">
              <div className="flex items-center mb-2 text-red-700 gap-2">
                <Flame size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Fuente Apócrifa</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2 italic">
                "Mandó hacer una colecta... para ofrecer un sacrificio por el pecado... Es un pensamiento santo y piadoso orar por los difuntos para que sean liberados del pecado."
              </p>
              <p className="text-xs font-bold text-red-800 text-right">— 2 Macabeos 12:43-46</p>
              <p className="text-xs text-slate-500 mt-2 border-t border-red-200 pt-2">
                Este pasaje es el fundamento principal para la doctrina del Purgatorio y las misas por los difuntos.
              </p>
            </div>

            {/* The Rebuttal */}
            <div className="bg-green-50 p-5 rounded-xl border border-green-100 relative">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-full shadow-sm text-xs font-bold text-slate-400 border border-slate-100">
                 VS
               </div>
              <div className="flex items-center mb-2 text-green-700 gap-2">
                <BookOpen size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Respuesta Bíblica</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2">
                La Biblia enseña que el destino eterno se sella al morir y que la sangre de Cristo es suficiente para limpiar todo pecado, sin necesidad de purificación posterior.
              </p>
              <ul className="text-xs space-y-2 text-slate-600">
                <li className="flex gap-2">
                  <span className="font-bold text-green-800 shrink-0">Hebreos 9:27:</span> 
                  "Está establecido para los hombres que mueran una sola vez, y después de esto el juicio."
                </li>
                <li className="flex gap-2">
                   <span className="font-bold text-green-800 shrink-0">1 Juan 1:7:</span> 
                   "La sangre de Jesucristo su Hijo nos limpia de todo pecado."
                </li>
              </ul>
            </div>
          </div>
        )
      },
      {
        id: 'theo-obras',
        title: '2. Salvación por Obras',
        content: (
          <div className="space-y-6">
            {/* The Problem */}
            <div className="bg-red-50 p-5 rounded-xl border border-red-100">
              <div className="flex items-center mb-2 text-red-700 gap-2">
                <AlertCircle size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Fuente Apócrifa</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-slate-700 italic">"Porque la limosna libra de la muerte y purga todo pecado."</p>
                  <p className="text-xs font-bold text-red-800 text-right">— Tobías 12:9</p>
                </div>
                <div>
                  <p className="text-sm text-slate-700 italic">"El agua apaga el fuego que llamea, y la limosna expía los pecados."</p>
                  <p className="text-xs font-bold text-red-800 text-right">— Eclesiástico 3:30</p>
                </div>
              </div>
            </div>

            {/* The Rebuttal */}
            <div className="bg-green-50 p-5 rounded-xl border border-green-100 relative">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-full shadow-sm text-xs font-bold text-slate-400 border border-slate-100">
                 VS
               </div>
              <div className="flex items-center mb-2 text-green-700 gap-2">
                <Cross size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Respuesta Bíblica</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2">
                El mensaje central del Nuevo Testamento es que la salvación es un regalo (gracia) recibido por fe, no un salario ganado por buenas acciones o dinero.
              </p>
               <ul className="text-xs space-y-2 text-slate-600">
                <li className="flex gap-2">
                  <span className="font-bold text-green-800 shrink-0">Efesios 2:8-9:</span> 
                  "Porque por gracia sois salvos por medio de la fe... no por obras, para que nadie se gloríe."
                </li>
                <li className="flex gap-2">
                   <span className="font-bold text-green-800 shrink-0">Gálatas 2:16:</span> 
                   "El hombre no es justificado por las obras de la ley, sino por la fe de Jesucristo."
                </li>
              </ul>
            </div>
          </div>
        )
      },
      {
        id: 'theo-magia',
        title: '3. Magia y Superstición',
        content: (
          <div className="space-y-6">
            {/* The Problem */}
            <div className="bg-red-50 p-5 rounded-xl border border-red-100">
              <div className="flex items-center mb-2 text-red-700 gap-2">
                <Shield size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Fuente Apócrifa</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2 italic">
                "Toma el corazón y el hígado del pez y quémalos... y el demonio olerá el humo y huirá y no volverá jamás."
              </p>
              <p className="text-xs font-bold text-red-800 text-right">— Tobías 6:7-8</p>
              <p className="text-xs text-slate-500 mt-2 border-t border-red-200 pt-2">
                Aquí, el ángel Rafael enseña un ritual de brujería/magia simpática para expulsar demonios, en lugar de usar la autoridad de Dios.
              </p>
            </div>

            {/* The Rebuttal */}
            <div className="bg-green-50 p-5 rounded-xl border border-green-100 relative">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-full shadow-sm text-xs font-bold text-slate-400 border border-slate-100">
                 VS
               </div>
              <div className="flex items-center mb-2 text-green-700 gap-2">
                <BookOpen size={20} />
                <h4 className="font-bold uppercase tracking-wider text-sm">Respuesta Bíblica</h4>
              </div>
              <p className="text-sm text-slate-700 mb-2">
                La Biblia condena la hechicería. Jesús y los apóstoles expulsaban demonios mediante la autoridad de la Palabra y el nombre de Jesús, nunca con humo ni amuletos.
              </p>
              <ul className="text-xs space-y-2 text-slate-600">
                <li className="flex gap-2">
                  <span className="font-bold text-green-800 shrink-0">Mateo 8:16:</span> 
                  "...y con la palabra echó fuera a los demonios."
                </li>
                <li className="flex gap-2">
                   <span className="font-bold text-green-800 shrink-0">Hechos 19:19:</span> 
                   Los nuevos creyentes quemaron sus libros de magia como señal de arrepentimiento.
                </li>
              </ul>
            </div>
          </div>
        )
      },
      {
        id: 'theo-valor',
        title: 'Valor Histórico (Conclusión)',
        content: (
          <div>
             <p className="text-lg mb-4">A pesar de los errores doctrinales, ¿sirven de algo?</p>
             <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
               <p className="font-medium text-blue-900 mb-3">Sí, como documentos históricos (no inspirados).</p>
               <ul className="space-y-2 text-sm text-blue-800">
                 <li>• Explican el silencio profético de 400 años.</li>
                 <li>• Muestran el origen de los Fariseos y la cultura en tiempos de Jesús.</li>
                 <li>• Narran la heroica resistencia judía (Macabeos) contra la cultura griega.</li>
               </ul>
             </div>
          </div>
        )
      }
    ],
    quiz: [
      {
        id: 3,
        question: "¿Qué doctrina controvertida aparece en 2 Macabeos?",
        options: ["La Trinidad", "Oración por los muertos", "Bautismo de infantes", "Predestinación"],
        correctIndex: 1
      }
    ]
  }
};