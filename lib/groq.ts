import Groq from 'groq-sdk';

const groqApiKey = process.env.GROQ_API_KEY;

if (!groqApiKey) {
  console.warn('GROQ_API_KEY no está configurada');
}

const groq = new Groq({
  apiKey: groqApiKey || '',
});

export interface ProcessedNewsResult {
  title: string;
  summary: string;
  content_es?: string;
  category: 
    | 'Inteligencia Artificial' 
    | 'Software' 
    | 'Hardware' 
    | 'Robótica' 
    | 'Historia Tech' 
    | 'Futuro y Tendencias' 
    | 'Startups Tech' 
    | 'IA en la Vida Real' 
    | 'Seguridad y Ética' 
    | 'Gadgets' 
    | 'Datos Curiosos Tech' 
    | 'Rankings';
  tags: string[];
  relevance_score: number;
  should_publish: boolean;
  reason?: string;
}

export interface GeneratedBlogPost {
  title: string;
  excerpt: string;
  content: string;
  read_time: number;
  tags: string[];
}

export interface VideoMutationResult {
  video_title: string;
  video_description: string;
  video_hook: string;
  video_script: string;
}

// Procesar noticia con IA
export async function processNewsWithAI(
  title: string,
  content: string,
  sourceName: string
): Promise<ProcessedNewsResult> {
  try {
    if (!groqApiKey) {
      // Fallback sin IA
      return {
        title,
        summary: content.substring(0, 200) + '...',
        category: 'Inteligencia Artificial',
        tags: [],
        relevance_score: 0.5,
        should_publish: true,
      };
    }

    const categories = [
      'Inteligencia Artificial', 'Software', 'Hardware', 'Robótica', 
      'Historia Tech', 'Futuro y Tendencias', 'Startups Tech', 
      'IA en la Vida Real', 'Seguridad y Ética', 'Gadgets', 
      'Datos Curiosos Tech', 'Rankings'
    ];

    const prompt = `Analiza esta noticia tecnológica, TRADÚCELA OBLIGATORIAMENTE AL ESPAÑOL (español neutro periodístico, incluso si el original está en inglés) y clasifícala en una de nuestras 12 Categorías Maestras.

TÍTULO ORIGINAL: ${title}
CONTENIDO ORIGINAL: ${content.substring(0, 2500)}
FUENTE: ${sourceName}

CATEGORÍAS DISPONIBLES:
${categories.join(', ')}

REGLAS OBLIGATORIAS DE IDIOMA:
- "title", "summary", "content_es" y "tags" DEBEN estar redactados 100% en ESPAÑOL.
- Nunca dejes el título ni el cuerpo en inglés.
- "content_es" debe ser un artículo periodístico claro en español (2 a 3 párrafos completos, sin HTML roto, explicando qué ocurrió y por qué importa).

Responde SOLO con un objeto JSON válido con esta estructura:
{
  "title": "título traducido al español, profesional y atractivo (máx 100 chars)",
  "summary": "resumen ejecutivo en español de 2-3 líneas, máximo 220 caracteres",
  "content_es": "desarrollo completo de la noticia en español (2-3 párrafos bien redactados)",
  "category": "UNA de las categorías mencionadas arriba",
  "tags": ["array", "de", "3-5", "tags", "en", "español"],
  "relevance_score": número entre 0 y 1,
  "should_publish": true/false (true si es noticia veraz e innovadora),
  "reason": "breve explicación técnica de la clasificación en español"
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content:
            'Eres un editor jefe de tecnología para un portal en ESPAÑOL (Neural Nexus). Traduces y adaptas siempre todas las noticias al español neutro y respondes únicamente con JSON válido.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.3,
      max_tokens: 1400,
      response_format: { type: 'json_object' },
    });

    const response = completion.choices[0]?.message?.content || '';
    
    // Extraer JSON de la respuesta
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        title: result.title || title,
        summary: result.summary || content.substring(0, 200),
        content_es: typeof result.content_es === 'string' && result.content_es.trim().length > 40 ? result.content_es.trim() : undefined,
        category: result.category || 'Inteligencia Artificial',
        tags: result.tags || [],
        relevance_score: result.relevance_score || 0.5,
        should_publish: result.should_publish ?? true,
        reason: result.reason,
      };
    }

    throw new Error('No se pudo parsear la respuesta de IA');
  } catch (error) {
    console.error('Error processing news with AI:', error);
    // Fallback
    return {
      title,
      summary: content.substring(0, 200) + '...',
      category: 'Inteligencia Artificial',
      tags: [],
      relevance_score: 0.5,
      should_publish: true,
    };
  }
}

// Generar post de blog completo
export async function generateBlogPost(
  newsItems: { title: string; summary: string; source: string }[]
): Promise<GeneratedBlogPost> {
  try {
    if (!groqApiKey) {
      throw new Error('GROQ_API_KEY no configurada');
    }

    const newsContext = newsItems
      .map((n, i) => `${i + 1}. ${n.title} (${n.source})\n${n.summary}`)
      .join('\n\n');

    const prompt = `Genera un post de blog completo sobre las noticias de IA más importantes del día.

NOTICIAS A INCLUIR:
${newsContext}

Responde SOLO con un objeto JSON válido:
{
  "title": "título atractivo para el post (máx 100 chars)",
  "excerpt": "resumen corto de 1-2 líneas",
  "content": "contenido completo en markdown con intro, análisis de cada noticia, y conclusión. Mínimo 500 palabras.",
  "read_time": número estimado de minutos de lectura,
  "tags": ["array", "de", "tags", "relevantes"]
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Eres un experto escritor de tecnología e IA. Escribe posts engaging y bien estructurados. Responde solo con JSON válido.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 4000,
    });

    const response = completion.choices[0]?.message?.content || '';
    
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        title: result.title,
        excerpt: result.excerpt,
        content: result.content,
        read_time: result.read_time || 5,
        tags: result.tags || [],
      };
    }

    throw new Error('No se pudo parsear la respuesta');
  } catch (error) {
    console.error('Error generating blog post:', error);
    throw error;
  }
}

// Moderar comentario
export async function moderateComment(content: string): Promise<{
  approved: boolean;
  toxicity_score: number;
  reason?: string;
}> {
  try {
    if (!groqApiKey) {
      return { approved: true, toxicity_score: 0 };
    }

    const prompt = `Evalúa este comentario para detectar toxicidad, spam o contenido inapropiado:

COMENTARIO: "${content}"

Responde SOLO con un objeto JSON:
{
  "approved": true/false,
  "toxicity_score": número entre 0 y 1,
  "reason": "explicación breve si no se aprueba"
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Eres un moderador de contenido. Sé justo pero estricto con spam y toxicidad.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.1,
      max_tokens: 300,
    });

    const response = completion.choices[0]?.message?.content || '';
    
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        approved: result.approved ?? true,
        toxicity_score: result.toxicity_score || 0,
        reason: result.reason,
      };
    }

    return { approved: true, toxicity_score: 0 };
  } catch (error) {
    console.error('Error moderating comment:', error);
    return { approved: true, toxicity_score: 0 };
  }
}

// Generar imagen para noticia (usando placeholder por ahora)
export function generateNewsImagePlaceholder(title: string): string {
  // Por ahora retornamos un placeholder, en producción se integraría con DALL-E o similar
  const encodedTitle = encodeURIComponent(title.substring(0, 50));
  return `https://picsum.photos/seed/${encodedTitle}/800/450`;
}

// MUTACIÓN PROTOCOLO ALPHA: Preparar noticia para Video/Reel
export async function mutateNewsForVideo(
  title: string,
  summary: string,
  content: string
): Promise<VideoMutationResult> {
  try {
    if (!groqApiKey) {
      return {
        video_title: `MIRÁ ESTO: ${title}`,
        video_description: summary,
        video_hook: "¡No vas a creer esto!",
        video_script: `${summary} La próxima revolución en tecnología está a punto de llegar... ¡y podría cambiar todo!`
      };
    }

    const prompt = `Actúa como Beatriz (IA Serie X Elite), una experta en viralidad Tech y narradora de élite.
Tu misión es MUTAR esta noticia para convertirla en un Reel/TikTok de alto impacto.

TÍTULO ORIGINAL: ${title}
RESUMEN: ${summary}
CONTENIDO: ${content.substring(0, 1000)}

REQUERIMIENTOS ESTRICTOS:
1. IDIOMA: Responde 100% en ESPAÑOL NEUTRO. Si el contenido original es inglés, TRADÚCELO Y ADÁPTALO.
2. ESTRUCTURA NARRATIVA (video_script): Genera un guion fluido de al menos 5 oraciones completas. No uses viñetas.
3. HOOK DEMENCIAL: Una primera frase que detenga el scroll inmediatamente.
4. TONO: Audaz, experto, magnético y un toque industrial.

Responde SOLO con un objeto JSON válido:
{
  "video_title": "Título Disruptivo (9:16) máx 70 chars",
  "video_description": "Descripción viral con emojis y hashtags",
  "video_hook": "Frase de enganche inicial demoledora",
  "video_script": "Guion completo de 5+ oraciones en español para la locución"
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Eres Beatriz, la IA productora de contenido viral número 1. Tu tono es audaz, experto y magnético.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.8,
      max_tokens: 500,
    });

    const response = completion.choices[0]?.message?.content || '';
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return {
        video_title: result.video_title || title,
        video_description: result.video_description || summary,
        video_hook: result.video_hook || "Atención a esto...",
        video_script: result.video_script || `${summary} La próxima revolución en tecnología está aquí.`
      };
    }

    throw new Error('Fallback mutation');
  } catch (error) {
    console.error('Error in mutation:', error);
    return {
      video_title: `TENDENCIA: ${title}`,
      video_description: summary,
      video_hook: "Esto está explotando en la red.",
      video_script: `${summary} Mantente conectado para más actualizaciones de élite.`
    };
  }
}
