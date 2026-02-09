
import React from 'react';
import { RPMFormData, GeneratedContent } from '../types';

interface Props {
  formData: RPMFormData;
  result: GeneratedContent;
}

const RPMPreview: React.FC<Props> = ({ formData, result }) => {
  return (
    <div id="rpm-table-container">
      <div className="text-center mb-10">
        <h1 className="text-2xl font-bold uppercase tracking-tight">Perencanaan Pembelajaran Mendalam (RPM)</h1>
        <p className="text-lg font-medium mt-1">Sesuai Kurikulum Merdeka</p>
      </div>

      <div className="space-y-8">
        {/* Identitas Table */}
        <section>
          <div className="bg-gray-100 p-2 font-bold uppercase border border-black text-center mb-0">I. Identitas</div>
          <table className="w-full border-collapse border border-black text-sm">
            <tbody>
              <tr>
                <td className="border border-black p-2 font-semibold w-1/3">Nama Satuan Pendidikan</td>
                <td className="border border-black p-2">{formData.schoolName}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Mata Pelajaran</td>
                <td className="border border-black p-2">{formData.subject}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Kelas/Semester</td>
                <td className="border border-black p-2">{formData.grade} / {parseInt(formData.grade) % 2 === 0 ? 'Genap' : 'Ganjil'}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Durasi Pertemuan</td>
                <td className="border border-black p-2">{formData.duration} (Total {formData.meetingCount} Pertemuan)</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Identifikasi Table */}
        <section>
          <div className="bg-gray-100 p-2 font-bold uppercase border border-black text-center mb-0">II. Identifikasi</div>
          <table className="w-full border-collapse border border-black text-sm">
            <tbody>
              <tr>
                <td className="border border-black p-2 font-semibold w-1/3">Karakteristik Siswa</td>
                <td className="border border-black p-2 text-justify">{result.identifikasi.siswa}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Materi Pelajaran</td>
                <td className="border border-black p-2">{formData.material}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Capaian Dimensi Lulusan</td>
                <td className="border border-black p-2">
                  <ul className="list-disc ml-4">
                    {formData.dimensions.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Desain Pembelajaran Table */}
        <section>
          <div className="bg-gray-100 p-2 font-bold uppercase border border-black text-center mb-0">III. Desain Pembelajaran</div>
          <table className="w-full border-collapse border border-black text-sm">
            <tbody>
              <tr>
                <td className="border border-black p-2 font-semibold w-1/3">Capaian Pembelajaran (CP)</td>
                <td className="border border-black p-2 text-justify">{formData.cp}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Lintas Disiplin Ilmu</td>
                <td className="border border-black p-2 text-justify">{result.desain.lintasDisiplin}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Tujuan Pembelajaran (TP)</td>
                <td className="border border-black p-2 text-justify">{formData.tp}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Topik Pembelajaran</td>
                <td className="border border-black p-2">{result.desain.topik}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Kemitraan Pembelajaran</td>
                <td className="border border-black p-2">{result.desain.kemitraan}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Lingkungan Pembelajaran</td>
                <td className="border border-black p-2">{result.desain.lingkungan}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Pemanfaatan Digital</td>
                <td className="border border-black p-2 text-justify italic">{result.desain.digital}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Pengalaman Belajar Table */}
        <section>
          <div className="bg-gray-100 p-2 font-bold uppercase border border-black text-center mb-0">IV. Pengalaman Belajar</div>
          {result.pengalaman.pertemuan.map((p, idx) => (
            <div key={idx} className="mb-4">
              <div className="bg-gray-50 p-1 px-4 border-x border-black font-semibold">Pertemuan {idx + 1}: {formData.meetingConfigs[idx].pedagogy}</div>
              <table className="w-full border-collapse border border-black text-sm">
                <tbody>
                  <tr>
                    <td className="border border-black p-2 font-semibold w-1/3">Kegiatan Awal (Memahami)</td>
                    <td className="border border-black p-2 text-justify">{p.memahami}</td>
                  </tr>
                  <tr>
                    <td className="border border-black p-2 font-semibold">Kegiatan Inti (Mengaplikasi)</td>
                    <td className="border border-black p-2 text-justify">{p.mengaplikasi}</td>
                  </tr>
                  <tr>
                    <td className="border border-black p-2 font-semibold">Kegiatan Penutup (Refleksi)</td>
                    <td className="border border-black p-2 text-justify">{p.refleksi}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </section>

        {/* Asesmen Table */}
        <section>
          <div className="bg-gray-100 p-2 font-bold uppercase border border-black text-center mb-0">V. Asesmen Pembelajaran</div>
          <table className="w-full border-collapse border border-black text-sm">
            <tbody>
              <tr>
                <td className="border border-black p-2 font-semibold w-1/3">Asesmen Awal (Diagnostik)</td>
                <td className="border border-black p-2 text-justify">{result.asesmen.awal}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Asesmen Proses (Formatif)</td>
                <td className="border border-black p-2 text-justify">{result.asesmen.proses}</td>
              </tr>
              <tr>
                <td className="border border-black p-2 font-semibold">Asesmen Akhir (Sumatif)</td>
                <td className="border border-black p-2 text-justify">{result.asesmen.akhir}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Signatures */}
        <section className="mt-16 text-sm">
          <div className="flex justify-between">
            <div className="text-center min-w-[200px]">
              <p>Mengetahui,</p>
              <p className="mb-20">Kepala {formData.schoolName}</p>
              <p className="font-bold underline uppercase">{formData.principalName}</p>
              <p>NIP. {formData.principalNip}</p>
            </div>
            <div className="text-center min-w-[200px]">
              <p>Jakarta, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="mb-20">Guru Mata Pelajaran</p>
              <p className="font-bold underline uppercase">{formData.teacherName}</p>
              <p>NIP. {formData.teacherNip}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RPMPreview;
