
import React, { useState, useRef } from 'react';
import { RPMFormData, GeneratedContent, PedagogicalPractice, GraduateDimension } from './types';
import { GRADES, PEDAGOGY_OPTIONS, DIMENSION_OPTIONS } from './constants';
import { generateRPMContent } from './services/geminiService';
import RPMPreview from './components/RPMPreview';
import { FileText, Wand2, Loader2, Save, Download, ClipboardCheck } from 'lucide-react';

const App: React.FC = () => {
  const [formData, setFormData] = useState<RPMFormData>({
    schoolName: '',
    teacherName: '',
    teacherNip: '',
    principalName: '',
    principalNip: '',
    level: 'SD',
    grade: '1',
    subject: '',
    cp: '',
    tp: '',
    material: '',
    meetingCount: 1,
    duration: '',
    meetingConfigs: [{ pedagogy: PedagogicalPractice.INKUIRI }],
    dimensions: []
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const level = e.target.value as 'SD' | 'SMP' | 'SMA';
    setFormData(prev => ({ ...prev, level, grade: GRADES[level][0] }));
  };

  const handleMeetingCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = parseInt(e.target.value) || 1;
    const configs = [...formData.meetingConfigs];
    if (count > configs.length) {
      for (let i = configs.length; i < count; i++) {
        configs.push({ pedagogy: PedagogicalPractice.INKUIRI });
      }
    } else {
      configs.splice(count);
    }
    setFormData(prev => ({ ...prev, meetingCount: count, meetingConfigs: configs }));
  };

  const handlePedagogyChange = (index: number, val: string) => {
    const configs = [...formData.meetingConfigs];
    configs[index].pedagogy = val as PedagogicalPractice;
    setFormData(prev => ({ ...prev, meetingConfigs: configs }));
  };

  const toggleDimension = (dim: GraduateDimension) => {
    setFormData(prev => {
      const dimensions = prev.dimensions.includes(dim)
        ? prev.dimensions.filter(d => d !== dim)
        : [...prev.dimensions, dim];
      return { ...prev, dimensions };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const content = await generateRPMContent(formData);
      setResult(content);
      // Scroll to result
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError("Gagal menghasilkan RPM. Pastikan API Key Anda valid.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-blue-700 text-white py-8 shadow-lg mb-8">
        <div className="container mx-auto px-4 flex items-center gap-4">
          <FileText className="w-10 h-10" />
          <div>
            <h1 className="text-3xl font-bold">Generator RPM</h1>
            <p className="text-blue-100 mt-1">Perencanaan Pembelajaran Mendalam Terotomasi</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100 mb-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Identitas Admin */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
                <Save className="w-5 h-5 text-blue-600" /> Identitas Pendidik & Satuan
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Satuan Pendidikan *</label>
                  <input required name="schoolName" value={formData.schoolName} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: SD Negeri 1 Jakarta" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Guru *</label>
                    <input required name="teacherName" value={formData.teacherName} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">NIP Guru *</label>
                    <input required name="teacherNip" value={formData.teacherNip} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kepala Sekolah *</label>
                    <input required name="principalName" value={formData.principalName} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">NIP Kepala Sekolah *</label>
                    <input required name="principalNip" value={formData.principalNip} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>
            </section>

            {/* Mata Pelajaran */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" /> Detail Pembelajaran
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jenjang *</label>
                  <select name="level" value={formData.level} onChange={handleLevelChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="SD">SD</option>
                    <option value="SMP">SMP</option>
                    <option value="SMA">SMA</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kelas *</label>
                  <select name="grade" value={formData.grade} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    {GRADES[formData.level].map(g => <option key={g} value={g}>Kelas {g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mata Pelajaran *</label>
                  <input required name="subject" value={formData.subject} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Matematika" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capaian Pembelajaran (CP) *</label>
                  <textarea required name="cp" value={formData.cp} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none h-24" placeholder="Salin CP dari kurikulum..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tujuan Pembelajaran (TP) *</label>
                  <textarea required name="tp" value={formData.tp} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none h-20" placeholder="Tentukan tujuan utama..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Materi Pelajaran *</label>
                  <input required name="material" value={formData.material} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Operasi Hitung Campuran" />
                </div>
              </div>
            </section>

            {/* Pertemuan & Pedagogi */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-blue-600" /> Pertemuan & Metode
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Pertemuan *</label>
                  <input type="number" min="1" max="10" name="meetingCount" value={formData.meetingCount} onChange={handleMeetingCountChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Durasi per Pertemuan *</label>
                  <input required name="duration" value={formData.duration} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: 2 x 35 menit" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {formData.meetingConfigs.map((config, idx) => (
                  <div key={idx} className="p-3 border rounded bg-blue-50/50">
                    <label className="block text-xs font-bold text-blue-700 uppercase mb-1">Pedagogi Pertemuan {idx + 1}</label>
                    <select value={config.pedagogy} onChange={(e) => handlePedagogyChange(idx, e.target.value)} className="w-full p-1.5 border rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm">
                      {PEDAGOGY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </section>

            {/* Dimensi Lulusan */}
            <section>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Dimensi Lulusan (Pilih sesuai kebutuhan)</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DIMENSION_OPTIONS.map(dim => (
                  <button key={dim} type="button" onClick={() => toggleDimension(dim)} className={`p-2 text-sm rounded border transition-colors ${formData.dimensions.includes(dim) ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300'}`}>
                    {dim}
                  </button>
                ))}
              </div>
            </section>

            <div className="pt-4">
              <button disabled={loading} type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-lg shadow-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
                {loading ? 'Sedang Memproses RPM...' : 'Generate Rencana Pembelajaran'}
              </button>
              {error && <p className="mt-4 text-red-600 text-center font-medium">{error}</p>}
            </div>
          </form>
        </div>

        {result && (
          <div id="result-section" className="mt-12 bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
            <div className="p-6 bg-gray-50 border-b flex flex-wrap gap-3 items-center justify-between no-print">
              <h3 className="text-xl font-bold text-gray-800">Preview Rencana Pembelajaran</h3>
              <div className="flex gap-2">
                <button onClick={() => window.print()} className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                  <Download className="w-4 h-4" /> Cetak PDF
                </button>
                <CopyAndOpenButton data={formData} result={result} />
              </div>
            </div>
            <div className="p-4 md:p-12 bg-white">
              <RPMPreview formData={formData} result={result} />
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-white border-t py-3 no-print z-10">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Generator RPM - Professional Educator Tools
        </div>
      </footer>
    </div>
  );
};

// Sub-component for copying to Google Docs
const CopyAndOpenButton: React.FC<{ data: RPMFormData, result: GeneratedContent }> = ({ data, result }) => {
  const [copied, setCopied] = useState(false);

  const handleAction = async () => {
    const el = document.getElementById('rpm-table-container');
    if (!el) return;

    try {
      // Use Clipboard API with text/html to preserve table formatting
      const type = "text/html";
      const blob = new Blob([el.innerHTML], { type });
      const item = new ClipboardItem({ [type]: blob });
      await navigator.clipboard.write([item]);
      
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
      
      // Open Google Docs in new tab
      window.open('https://docs.google.com/create', '_blank');
      alert("Konten telah disalin ke clipboard! Silakan tempel (Ctrl+V) di tab Google Dokumen yang baru dibuka.");
    } catch (err) {
      console.error('Gagal menyalin:', err);
      alert('Maaf, fitur salin otomatis tidak didukung di browser ini. Silakan salin tabel secara manual.');
    }
  };

  return (
    <button onClick={handleAction} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-all shadow-sm">
      {copied ? <ClipboardCheck className="w-4 h-4" /> : <ClipboardCheck className="w-4 h-4" />}
      {copied ? 'Tersalin!' : 'Salin & Buka di Google Dokumen'}
    </button>
  );
};

export default App;
