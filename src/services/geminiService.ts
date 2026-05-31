import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateOutline = async (title: string, genre: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Buatkan outline cerita mendalam untuk judul "${title}" dengan genre "${genre}". Berikan dalam format poin-poin yang terstruktur.`,
    config: {
      systemInstruction: "Anda adalah asisten penulis profesional. Berikan outline yang kreatif dan logis.",
    },
  });
  return response.text;
};

export const continueWriting = async (currentText: string, context: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Lanjutkan tulisan berikut ini berdasarkan konteks "${context}":\n\n${currentText}`,
    config: {
      systemInstruction: "Anda adalah penulis fiksi berbakat. Lanjutkan cerita dengan gaya bahasa yang konsisten dan menarik. Berikan hanya kelanjutannya saja, maksimal 150 kata.",
    },
  });
  return response.text;
};

export const refineContent = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Sempurnakan teks berikut agar lebih puitis, mengalir, dan profesional tanpa mengubah maknanya secara drastis:\n\n${text}`,
    config: {
      systemInstruction: "Anda adalah editor sastra senior. Fokus pada diksi dan ritme kalimat.",
    },
  });
  return response.text;
};

export const checkGrammar = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Periksa tata bahasa dan ejaan (PUEBI/KBBI) pada teks berikut. Berikan versi yang sudah diperbaiki dan penjelasan singkat jika ada kesalahan fatal:\n\n${text}`,
    config: {
      systemInstruction: "Anda adalah ahli bahasa Indonesia. Bantu penulis memperbaiki ejaan dan tata bahasa.",
    },
  });
  return response.text;
};

export const suggestCover = async (title: string, description: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [
        { text: `Create a professional book cover design for a book titled "${title}". Description: ${description}. High quality, cinematic, editorial style.` },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
