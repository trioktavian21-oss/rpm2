
import { GoogleGenAI, Type } from "@google/genai";
import { RPMFormData, GeneratedContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateRPMContent(data: RPMFormData): Promise<GeneratedContent> {
  const prompt = `
    Bertindaklah sebagai pakar Kurikulum Merdeka dan Perencanaan Pembelajaran Mendalam (RPM).
    Berdasarkan input berikut, hasilkan detail rencana pembelajaran dalam Bahasa Indonesia yang formal dan terstruktur.
    
    Data Input:
    - Jenjang: ${data.level}
    - Kelas: ${data.grade}
    - Mata Pelajaran: ${data.subject}
    - Capaian Pembelajaran (CP): ${data.cp}
    - Tujuan Pembelajaran (TP): ${data.tp}
    - Materi: ${data.material}
    - Jumlah Pertemuan: ${data.meetingCount}
    - Praktik Pedagogis per Pertemuan: ${data.meetingConfigs.map((c, i) => `P${i+1}: ${c.pedagogy}`).join(', ')}
    - Dimensi Lulusan: ${data.dimensions.join(', ')}

    Persyaratan Output (Harus JSON):
    1. Identifikasi Siswa: Gambarkan karakteristik siswa sesuai jenjang dan materi secara otomatis.
    2. Lintas Disiplin Ilmu: Tentukan kaitan materi ini dengan mata pelajaran lain secara otomatis.
    3. Topik Pembelajaran: Buat judul topik yang menarik dari materi.
    4. Kemitraan Pembelajaran: Tentukan pihak luar (orang tua, komunitas, instansi) yang bisa dilibatkan.
    5. Lingkungan Pembelajaran: Tentukan setting kelas atau luar kelas yang sesuai.
    6. Pemanfaatan Digital: Berikan referensi tools online (URL atau nama tool) yang relevan.
    7. Pengalaman Belajar (per pertemuan):
       - Memahami (Kegiatan Awal): Langkah pembukaan yang berkesadaran/bermakna.
       - Mengaplikasi (Kegiatan Inti): Langkah sesuai sintaks praktik pedagogis yang dipilih.
       - Refleksi (Kegiatan Penutup): Langkah penutup dan penguatan.
    8. Asesmen: Detail asesmen awal (diagnostik), proses (formatif), dan akhir (sumatif).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          identifikasi: {
            type: Type.OBJECT,
            properties: {
              siswa: { type: Type.STRING }
            },
            required: ["siswa"]
          },
          desain: {
            type: Type.OBJECT,
            properties: {
              lintasDisiplin: { type: Type.STRING },
              topik: { type: Type.STRING },
              kemitraan: { type: Type.STRING },
              lingkungan: { type: Type.STRING },
              digital: { type: Type.STRING }
            },
            required: ["lintasDisiplin", "topik", "kemitraan", "lingkungan", "digital"]
          },
          pengalaman: {
            type: Type.OBJECT,
            properties: {
              pertemuan: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    memahami: { type: Type.STRING },
                    mengaplikasi: { type: Type.STRING },
                    refleksi: { type: Type.STRING }
                  },
                  required: ["memahami", "mengaplikasi", "refleksi"]
                }
              }
            },
            required: ["pertemuan"]
          },
          asesmen: {
            type: Type.OBJECT,
            properties: {
              awal: { type: Type.STRING },
              proses: { type: Type.STRING },
              akhir: { type: Type.STRING }
            },
            required: ["awal", "proses", "akhir"]
          }
        },
        required: ["identifikasi", "desain", "pengalaman", "asesmen"]
      }
    }
  });

  return JSON.parse(response.text.trim()) as GeneratedContent;
}
