import React, { useState, useRef } from 'react';

// 1. TOP-LEVEL INDEPENDENT SVG ICONS (100% Stable)
function GraduationCapIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  );
}

function BookOpenIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}

function FileTextIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function SmileIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function GamepadIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
    </svg>
  );
}

function CalculatorIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

function TargetIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function LineChartIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

function SettingsIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    </svg>
  );
}

function UploadIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  );
}

function DownloadIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}

function SparklesIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

const apiKey = ""; // API key disediakan oleh environment

// Dynamic Initial Content Builder for Preview
const getInitialDemoResult = (mapel, pokokMateri, namaSekolah, jenjang, kelas, jam, kurikulum, selectedProfiles, guru, idGuru, kepsek, idKepsek) => `
  <div style="text-align: center; font-family: 'Arial', sans-serif;">
    <h1 style="margin: 0; font-size: 18px; text-transform: uppercase;">MODUL AJAR / RENCANA PELAKSANAAN PEMBELAJARAN (RPP)</h1>
    <h2 style="margin: 5px 0 20px 0; font-size: 14px; font-weight: normal; border-bottom: 2px solid #000; padding-bottom: 10px;">LANDASAN: ${kurikulum.toUpperCase()}</h2>
  </div>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-family: Arial, sans-serif;">
    <tr>
      <td style="width: 25%; font-weight: bold; border: none; padding: 4px;">Sekolah</td>
      <td style="width: 3%; border: none; padding: 4px;">:</td>
      <td style="width: 72%; border: none; padding: 4px; font-weight: bold;">${namaSekolah}</td>
    </tr>
    <tr>
      <td style="font-weight: bold; border: none; padding: 4px;">Mata Pelajaran</td>
      <td style="border: none; padding: 4px;">:</td>
      <td style="border: none; padding: 4px; font-weight: bold; color: #1e3a8a;">${mapel}</td>
    </tr>
    <tr>
      <td style="font-weight: bold; border: none; padding: 4px;">Pokok Materi</td>
      <td style="border: none; padding: 4px;">:</td>
      <td style="border: none; padding: 4px; font-weight: bold; color: #10b981;">${pokokMateri}</td>
    </tr>
    <tr>
      <td style="font-weight: bold; border: none; padding: 4px;">Kelas / Semester</td>
      <td style="border: none; padding: 4px;">:</td>
      <td style="border: none; padding: 4px;">Kelas ${kelas} (${jenjang}) / Ganjil</td>
    </tr>
    <tr>
      <td style="font-weight: bold; border: none; padding: 4px;">Alokasi Waktu</td>
      <td style="border: none; padding: 4px;">:</td>
      <td style="border: none; padding: 4px;">${jam}</td>
    </tr>
  </table>

  <h2 style="font-size: 13px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 3px;">I. PROFIL PELAJAR PANCASILA & VALUE</h2>
  <p style="text-align: justify; margin-bottom: 5px;">Pembelajaran ini dirancang secara khusus untuk membentuk karakter peserta didik melalui dimensi berikut:</p>
  <ul style="margin-top: 5px; padding-left: 20px;">
    ${selectedProfiles.map(p => `<li><strong>${p}</strong>: Diintegrasikan ke dalam aktivitas kolaborasi diskusi dan penyusunan solusi masalah secara jujur dan tangguh.</li>`).join('')}
  </ul>

  <h2 style="font-size: 13px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 3px;">II. TUJUAN PEMBELAJARAN (TP)</h2>
  <ol style="margin-top: 5px; padding-left: 20px;">
    <li>Peserta didik secara mandiri mampu menjabarkan esensi teoretis dari <strong>${pokokMateri}</strong> dengan penalaran kritis yang objektif.</li>
    <li>Peserta didik mampu menerapkan prinsip penyelesaian kasus berbasis topik <strong>${pokokMateri}</strong> ke dalam skenario kehidupan nyata.</li>
  </ol>

  <h2 style="font-size: 13px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 3px;">III. URAIAN UTUH MATERI PEMBELAJARAN</h2>
  <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; padding: 15px; border-radius: 6px; margin-top: 5px; text-align: justify;">
    <h3 style="margin-top:0; color:#1e3a8a;">1. Konseptual Dasar ${pokokMateri}</h3>
    <p style="margin-bottom: 12px;">Materi <strong>${pokokMateri}</strong> pada mata pelajaran <strong>${mapel}</strong> merupakan pilar penting dalam membentuk nalar terstruktur siswa. Pembahasan mencakup prinsip fundamental, identifikasi pola masalah, dekomposisi data bervolume besar, serta penyusunan algoritma solusi yang sistematis.</p>
    
    <!-- Inline SVG concept diagram to represent high-quality graphic support -->
    <div style="text-align: center; margin: 15px 0; background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 12px;">
      <svg width="100%" height="120" viewBox="0 0 400 120" style="max-width: 400px; display: inline-block;">
        <rect x="10" y="35" width="90" height="50" rx="5" fill="#3B82F6" />
        <text x="55" y="65" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Input Masalah</text>
        
        <line x1="100" y1="60" x2="140" y2="60" stroke="#000" stroke-width="2" marker-end="url(#arrow)" />
        
        <rect x="140" y="35" width="120" height="50" rx="5" fill="#10B981" />
        <text x="200" y="65" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Analisis ${pokokMateri}</text>
        
        <line x1="260" y1="60" x2="300" y2="60" stroke="#000" stroke-width="2" marker-end="url(#arrow)" />
        
        <rect x="300" y="35" width="90" height="50" rx="5" fill="#8B5CF6" />
        <text x="345" y="65" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Solusi Rapi</text>
        
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#000"/>
          </marker>
        </defs>
      </svg>
      <p style="font-size: 11px; color: #666; margin: 5px 0 0 0; font-style: italic;"></p>
    </div>

    <h3 style="color:#1e3a8a; margin-top: 15px;">2. Studi Kasus Penerapan Nyata</h3>
    <p>Siswa diajak mengamati dan memodelkan masalah riil di sekitar sekolah (seperti antrean koperasi atau pemilahan berkas perpustakaan). Dengan visualisasi yang jelas, siswa dapat membagi masalah tersebut ke dalam komponen-komponen kecil, mempermudah koordinasi, dan mempercepat pencapaian target kerja secara efisien.</p>
  </div>

  <h2 style="font-size: 13px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 3px;">IV. LANGKAH-LANGKAH KEGIATAN PEMBELAJARAN</h2>
  <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; margin-top: 10px;">
    <thead>
      <tr style="background-color: #f2f2f2;">
        <th style="border: 1px solid #000; padding: 8px; text-align: center; width: 15%;">Kegiatan</th>
        <th style="border: 1px solid #000; padding: 8px; text-align: left; width: 70%;">Aktivitas Skenario</th>
        <th style="border: 1px solid #000; padding: 8px; text-align: center; width: 15%;">Waktu</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center; vertical-align: top;">Awal</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: justify; vertical-align: top;">
          Guru mengkondisikan kelas, melakukan presensi, berdoa, memberikan motivasi kontekstual, serta menyampaikan pilar Profil Pancasila yang akan dicapai hari ini.
        </td>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; vertical-align: top;">15 Menit</td>
      </tr>
      <tr>
        <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center; vertical-align: top;">Inti</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: justify; vertical-align: top;">
          Siswa secara berkelompok mengeksplorasi uraian materi pokok <strong>${pokokMateri}</strong>, memecahkan lembar kerja kelompok, menguji hipotesis, dan mempresentasikan hasil di hadapan rekan sejawat.
        </td>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; vertical-align: top;">60 Menit</td>
      </tr>
      <tr>
        <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center; vertical-align: top;">Akhir</td>
        <td style="border: 1px solid #000; padding: 8px; text-align: justify; vertical-align: top;">
          Siswa bersama guru merumuskan rangkuman, melaksanakan penilaian refleksi mandiri, dan menutup kelas dengan doa bersama.
        </td>
        <td style="border: 1px solid #000; padding: 8px; text-align: center; vertical-align: top;">15 Menit</td>
      </tr>
    </tbody>
  </table>

  <div style="margin-top: 40px; width: 100%; display: flex; justify-content: space-between; font-family: Arial, sans-serif;">
    <div style="text-align: center; width: 45%;">
      <p style="margin: 0;">Mengetahui,</p>
      <p style="margin: 0; font-weight: bold;">Kepala Sekolah</p>
      <br/><br/><br/>
      <p style="margin: 0; text-decoration: underline; font-weight: bold;">${kepsek}</p>
      <p style="margin: 0; font-size: 11px; color: #555;">${idKepsek}</p>
    </div>
    <div style="text-align: center; width: 45%;">
      <p style="margin: 0;">Titimangsa Resmi,</p>
      <p style="margin: 0; font-weight: bold;">Guru Mata Pelajaran,</p>
      <br/><br/><br/>
      <p style="margin: 0; text-decoration: underline; font-weight: bold;">${guru}</p>
      <p style="margin: 0; font-size: 11px; color: #555;">${idGuru}</p>
    </div>
  </div>
`;

export default function App() {
  // State Management
  const [activeTab, setActiveTab] = useState('rpp');
  const [namaSekolah, setNamaSekolah] = useState('SMA Negeri 1 Nusantara');
  const [jenjang, setJenjang] = useState('SMA');
  const [kelas, setKelas] = useState('10');
  const [mapel, setMapel] = useState('Informatika');
  const [pokokMateri, setPokokMateri] = useState('Berpikir Komputasional');
  const [kurikulum, setKurikulum] = useState('Kurikulum Merdeka');
  
  // Administrative Identity Inputs State
  const [jamPertemuan, setJamPertemuan] = useState('2 x 45 Menit');
  const [namaGuru, setNamaGuru] = useState('Mukhlasin, S.Pd.');
  const [idGuru, setIdGuru] = useState('NIP. 199304152019031005');
  const [namaKepsek, setNamaKepsek] = useState('Dr. H. Ahmad Sunarto, M.Pd.');
  const [idKepsek, setIdKepsek] = useState('NIP. 197812102005011002');

  // 8 Profil Pelajar Pancasila State
  const [profiles, setProfiles] = useState({
    'Beriman & Bertakwa kepada Tuhan YME': true,
    'Berkebinekaan Global': true,
    'Bergotong Royong': true,
    'Mandiri': true,
    'Bernalar Kritis': true,
    'Kreatif': true,
    'Berintegritas': false,
    'Peduli Lingkungan & Sosial': false
  });

  const [jenisSoal, setJenisSoal] = useState({
    pg: true,
    essay: true,
    uraian: false,
    mencocokan: false,
    gambar: false
  });
  const [cp, setCp] = useState('Siswa mampu menerapkan berpikir komputasional untuk menghasilkan beberapa solusi dari persoalan dengan data diskrit bervolume besar.');
  const [promptText, setPromptText] = useState('Buatkan dengan pendekatan aktif, menyenangkan, dan fokus pada pemecahan kasus nyata di sekitar sekolah.');
  
  const [loading, setLoading] = useState(false);
  const [engineStatus, setEngineStatus] = useState('Optimal (Hybrid AI)'); 
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  const [error, setError] = useState('');

  // Get active profiles as a list
  const getSelectedProfilesList = () => {
    return Object.entries(profiles)
      .filter(([_, checked]) => checked)
      .map(([name]) => name);
  };

  const initialDemoContent = getInitialDemoResult(
    'Informatika', 
    'Berpikir Komputasional', 
    'SMA Negeri 1 Nusantara',
    'SMA', 
    '10', 
    '2 x 45 Menit', 
    'Kurikulum Merdeka', 
    ['Beriman & Bertakwa kepada Tuhan YME', 'Berkebinekaan Global', 'Bergotong Royong', 'Mandiri', 'Bernalar Kritis', 'Kreatif'],
    'Mukhlasin, S.Pd.', 
    'NIP. 199304152019031005', 
    'Dr. H. Ahmad Sunarto, M.Pd.', 
    'NIP. 197812102005011002'
  );

  const [resultHTML, setResultHTML] = useState(initialDemoContent); 
  const resultRef = useRef(null);

  // Mapping Jenjang to Kelas
  const kelasOptions = {
    'SD': ['1', '2', '3', '4', '5', '6'],
    'SMP': ['7', '8', '9'],
    'SMA': ['10', '11', '12'],
    'SMK': ['10', '11', '12'],
  };

  const handleJenjangChange = (e) => {
    const selectedJenjang = e.target.value;
    setJenjang(selectedJenjang);
    if (selectedJenjang && kelasOptions[selectedJenjang]) {
      setKelas(kelasOptions[selectedJenjang][0]);
    } else {
      setKelas('');
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCp(event.target.result);
      };
      reader.readAsText(file);
    }
  };

  const handleJenisSoalChange = (type) => {
    setJenisSoal(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleProfileToggle = (profileName) => {
    setProfiles(prev => ({ ...prev, [profileName]: !prev[profileName] }));
  };

  const loadDemoData = () => {
    setNamaSekolah('SMK ISLAM RANDUDONGKAL');
    setMapel('Informatika');
    setPokokMateri('Berpikir Komputasional');
    setJamPertemuan('2 x 45 Menit');
    setNamaGuru('Mukholik, S.Kom.');
    setIdGuru('NIY. 199304152019031005');
    setNamaKepsek('Abdullah Azam, S.Pd.');
    setIdKepsek('NIY. 197812102005011002');
    setJenjang('SMK');
    setKelas('10');
    setKurikulum('Kurikulum Merdeka');
    setProfiles({
      'Beriman & Bertakwa kepada Tuhan YME': true,
      'Berkebinekaan Global': true,
      'Bergotong Royong': true,
      'Mandiri': true,
      'Bernalar Kritis': true,
      'Kreatif': true,
      'Berintegritas': false,
      'Peduli Lingkungan & Sosial': false
    });
    setCp('Siswa mampu menerapkan berpikir komputasional untuk menghasilkan beberapa solusi dari persoalan dengan data diskrit bervolume besar.');
    setPromptText('Buatkan dengan pendekatan aktif, menyenangkan, dan fokus pada pemecahan kasus nyata di sekitar sekolah.');
    setResultHTML(getInitialDemoResult(
      'Informatika', 
      'Berpikir Komputasional', 
      'SMK ISLAM RANDUDONGKAL',
      'SMK', 
      '10', 
      '2 x 45 Menit', 
      'Kurikulum Merdeka', 
      ['Beriman & Bertakwa kepada Tuhan YME', 'Berkebinekaan Global', 'Bergotong Royong', 'Mandiri', 'Bernalar Kritis', 'Kreatif'],
      'Mukholik, S.Kom.', 
      'NIY. 199304152019031005', 
      'Abdullah Azam, S.Pd.', 
      'NIY. 197812102005011002'
    ));
    setError('');
    triggerNotification('Contoh dokumen kustom resmi berhasil dimuat!');
  };

  const triggerNotification = (msg) => {
    setNotificationMsg(msg);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 4000);
  };

  // Safe and Rich Local Response Engine with F4 dimensions
  const generateLocalResponse = (tab, targetMapel, targetPokokMateri, targetNamaSekolah, targetJenjang, targetKelas, targetKurikulum, targetPrompt) => {
    const sanitizedMapel = targetMapel || 'Mata Pelajaran';
    const sanitizedPokok = targetPokokMateri || 'Pokok Materi';
    const sanitizedSekolah = targetNamaSekolah || 'Sekolah Terdaftar';
    const classText = `Kelas ${targetKelas || 'Semua Kelas'} (${targetJenjang || 'Semua Jenjang'})`;
    const selectedProfilesList = getSelectedProfilesList();
    
    switch (tab) {
      case 'rpp':
        return `
          <div style="text-align: center; font-family: 'Arial', sans-serif;">
            <h1 style="margin: 0; font-size: 20px; text-transform: uppercase;">MODUL AJAR / RENCANA PELAKSANAAN PEMBELAJARAN (RPP)</h1>
            <h2 style="margin: 5px 0 20px 0; font-size: 15px; font-weight: normal; border-bottom: 2px solid #000; padding-bottom: 8px;">LANDASAN: ${targetKurikulum.toUpperCase()}</h2>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="width: 25%; font-weight: bold; border: none; padding: 4px;">Sekolah</td>
              <td style="width: 3%; border: none; padding: 4px;">:</td>
              <td style="width: 72%; border: none; padding: 4px; font-weight: bold;">${sanitizedSekolah}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; border: none; padding: 4px;">Mata Pelajaran</td>
              <td style="border: none; padding: 4px;">:</td>
              <td style="border: none; padding: 4px; font-weight: bold; color: #1e3a8a;">${sanitizedMapel}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; border: none; padding: 4px;">Pokok Materi</td>
              <td style="border: none; padding: 4px;">:</td>
              <td style="border: none; padding: 4px; font-weight: bold; color: #10b981;">${sanitizedPokok}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; border: none; padding: 4px;">Sasaran Kelas</td>
              <td style="border: none; padding: 4px;">:</td>
              <td style="border: none; padding: 4px;">${classText}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; border: none; padding: 4px;">Alokasi Waktu</td>
              <td style="border: none; padding: 4px;">:</td>
              <td style="border: none; padding: 4px;">${jamPertemuan}</td>
            </tr>
          </table>

          <h2 style="font-size: 14px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 15px; padding-bottom: 2px;">I. PROFIL PELAJAR PANCASILA & VALUE</h2>
          <ul style="padding-left: 20px;">
            ${selectedProfilesList.map(p => `<li><strong>${p}</strong>: Diimplementasikan dalam kerja tim, penalaran mandiri, dan integrasi akhlak mulia selama pembelajaran.</li>`).join('')}
          </ul>

          <h2 style="font-size: 14px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 15px; padding-bottom: 2px;">II. TUJUAN PEMBELAJARAN (TP)</h2>
          <ol>
            <li>Menganalisis konsep utama pokok materi <strong>${sanitizedPokok}</strong> secara mendalam.</li>
            <li>Memecahkan tantangan studi kasus terstruktur terkait <strong>${sanitizedPokok}</strong> dengan mengedepankan kerja sama kelompok.</li>
          </ol>

          <h2 style="font-size: 14px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 2px;">III. MATERI PEMBELAJARAN SECARA UTUH (Generated)</h2>
          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; padding: 15px; border-radius: 6px; text-align: justify; line-height: 1.6;">
            <h3 style="margin-top:0; color:#1e3a8a; font-size:12pt;">1. Kajian Teoritis: ${sanitizedPokok}</h3>
            <p>Materi <em>${sanitizedPokok}</em> pada pelajaran <em>${sanitizedMapel}</em> melatih siswa untuk mengonstruksikan landasan pengetahuan secara runtut dan objektif. Siswa diajarkan bagaimana melakukan observasi awal terhadap fenomena terkait, melakukan klasifikasi data, mendeteksi pola yang muncul, serta menarik kesimpulan komparatif secara mandiri.</p>
            
            <div style="text-align: center; margin: 15px 0; background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 12px;">
              <svg width="100%" height="130" viewBox="0 0 400 130" style="max-width: 400px; display: inline-block;">
                <rect x="10" y="40" width="100" height="45" rx="4" fill="#2563EB" />
                <text x="60" y="66" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">1. Dekomposisi</text>
                
                <path d="M 110 62.5 L 140 62.5" stroke="#4B5563" stroke-width="1.5" />
                
                <rect x="140" y="40" width="120" height="45" rx="4" fill="#D97706" />
                <text x="200" y="66" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">2. Abstraksi Konsep</text>
                
                <path d="M 260 62.5 L 290 62.5" stroke="#4B5563" stroke-width="1.5" />
                
                <rect x="290" y="40" width="100" height="45" rx="4" fill="#059669" />
                <text x="340" y="66" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">3. Pola & Aksi</text>
              </svg>
              <p style="font-size: 11px; color: #555; margin: 6px 0 0 0; font-style: italic;"></p>
            </div>

            <h3 style="color:#1e3a8a; font-size:12pt; margin-top:15px;">2. Hubungan dengan Nilai Pelajar Pancasila</h3>
            <p>Melalui pengerjaan studi kasus, nilai karakter seperti gotong royong, bernalar kritis, dan kemandirian ditanamkan secara aktif. Siswa dipaksa berdiskusi guna menelurkan jalan keluar yang orisinal.</p>
          </div>

          <h2 style="font-size: 14px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 20px; padding-bottom: 2px;">IV. LANGKAH-LANGKAH KEGIATAN PEMBELAJARAN</h2>
          <table style="width: 100%; border-collapse: collapse; border: 1px solid #000; margin-top: 8px;">
            <thead>
              <tr style="background-color: #f3f4f6;">
                <th style="border: 1px solid #000; padding: 8px; width: 15%;">Tahapan</th>
                <th style="border: 1px solid #000; padding: 8px; text-align: left; width: 70%;">Aktivitas Skenario Pembelajaran</th>
                <th style="border: 1px solid #000; padding: 8px; width: 15%;">Waktu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center;">Awal</td>
                <td style="border: 1px solid #000; padding: 8px;">
                  1. Guru membuka pembelajaran di <strong>${sanitizedSekolah}</strong>, memeriksa kesiapan belajar, dan membacakan nilai Profil Pancasila yang diusung.<br/>
                  2. Melakukan apersepsi interaktif dengan studi kasus dasar.
                </td>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">15 Menit</td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center;">Inti</td>
                <td style="border: 1px solid #000; padding: 8px;">
                  Siswa berdiskusi dalam kelompok, melakukan riset mandiri dari lembar rangkuman materi <strong>${sanitizedPokok}</strong> di atas, memecahkan lembar kerja kasus nyata, dan melakukan presentasi kelompok di papan tulis.
                </td>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">60 Menit</td>
              </tr>
              <tr>
                <td style="border: 1px solid #000; padding: 8px; font-weight: bold; text-align: center;">Akhir</td>
                <td style="border: 1px solid #000; padding: 8px;">
                  Guru memimpin refleksi dan konfirmasi akhir materi. Kegiatan ditutup dengan evaluasi sumatif singkat dan doa penutup kelas.
                </td>
                <td style="border: 1px solid #000; padding: 8px; text-align: center;">15 Menit</td>
              </tr>
            </tbody>
          </table>

          <div style="margin-top: 45px; width: 100%; display: flex; justify-content: space-between;">
            <div style="text-align: center; width: 45%;">
              <p style="margin: 0;">Mengetahui,</p>
              <p style="margin: 0; font-weight: bold;">Kepala Sekolah</p>
              <br/><br/><br/>
              <p style="margin: 0; text-decoration: underline; font-weight: bold;">${namaKepsek}</p>
              <p style="margin: 0; font-size: 11px; color: #555;">${idKepsek}</p>
            </div>
            <div style="text-align: center; width: 45%;">
              <p style="margin: 0;">Jakarta, 19 Mei 2026</p>
              <p style="margin: 0; font-weight: bold;">Guru Mata Pelajaran,</p>
              <br/><br/><br/>
              <p style="margin: 0; text-decoration: underline; font-weight: bold;">${namaGuru}</p>
              <p style="margin: 0; font-size: 11px; color: #555;">${idGuru}</p>
            </div>
          </div>
        `;
      case 'soal':
        return `
          <div style="text-align: center; font-family: 'Arial', sans-serif;">
            <h1 style="margin: 0; font-size: 18px; text-transform: uppercase;">NASKAH EVALUASI ASESMEN SISWA</h1>
            <h2 style="margin: 5px 0 20px 0; font-size: 14px; font-weight: normal; border-bottom: 2px solid #000; padding-bottom: 8px;">MATA PELAJARAN: ${sanitizedMapel.toUpperCase()} - POKOK MATERI: ${sanitizedPokok.toUpperCase()}</h2>
          </div>
          <p>Selesaikan uji kompetensi materi <strong>${sanitizedPokok}</strong> di bawah ini secara mandiri dan jujur sesuai tuntutan karakter profil pelajar pancasila!</p>
          <p><strong>Soal Pilihan Ganda:</strong></p>
          <p>1. Karakteristik utama yang membedakan keberhasilan implementasi materi <strong>${sanitizedPokok}</strong> di lapangan adalah...</p>
          <p>A. Kedalaman materi yang dihafalkan siswa<br/>B. Kemampuan memecahkan masalah kontekstual yang terjadi sehari-hari<br/>C. Ketepatan mencatat rangkuman tanpa celah<br/>D. Jumlah lembar buku administrasi yang dicetak</p>
          <p><em>Kunci: B. Pembahasan: Pembelajaran modern menekankan keterhubungan erat kompetensi ${sanitizedPokok} dengan aksi nyata pemecahan kasus riil.</em></p>
          
          <div style="margin-top: 45px; width: 100%; display: flex; justify-content: space-between;">
            <div style="text-align: center; width: 45%;">
              <p style="margin: 0;">Mengetahui,</p>
              <p style="margin: 0; font-weight: bold;">Kepala Sekolah</p>
              <br/><br/><br/>
              <p style="margin: 0; text-decoration: underline; font-weight: bold;">${namaKepsek}</p>
              <p style="margin: 0; font-size: 11px; color: #555;">${idKepsek}</p>
            </div>
            <div style="text-align: center; width: 45%;">
              <p style="margin: 0;">Guru Mata Pelajaran,</p>
              <br/><br/><br/>
              <p style="margin: 0; text-decoration: underline; font-weight: bold;">${namaGuru}</p>
              <p style="margin: 0; font-size: 11px; color: #555;">${idGuru}</p>
            </div>
          </div>
        `;
      default:
        return getInitialDemoResult(sanitizedMapel, sanitizedPokok, sanitizedSekolah, targetJenjang, targetKelas, jamPertemuan, targetKurikulum, selectedProfilesList, namaGuru, idGuru, namaKepsek, idKepsek);
    }
  };

  const constructPrompt = () => {
    const selectedProfilesList = getSelectedProfilesList().join(', ');
    let taskContext = "";
    
    switch (activeTab) {
      case 'rpp':
        taskContext = `
          Buatkan dokumen perangkat pembelajaran (Modul Ajar / RPP) lengkap dengan kurikulum ${kurikulum}.
          Wajib menjabarkan komponen berikut secara mendalam:
          1. Identitas Lengkap (Sekolah: ${namaSekolah}, Mata Pelajaran: ${mapel}, Pokok Materi: ${pokokMateri}, Jenjang/Kelas: ${jenjang} / Kelas ${kelas}, Alokasi Waktu: ${jamPertemuan}).
          2. Integrasi Profil Pelajar Pancasila yang Diusung: ${selectedProfilesList}.
          3. Kompetensi Inti & Tujuan Pembelajaran (TP) yang terukur.
          4. URAIAN MATERI PEMBELAJARAN SECARA LENGKAP: Jabarkan isi materi pelajaran secara mendalam dan utuh mengenai ${pokokMateri} agar guru bisa langsung membaca/menjelaskannya kepada siswa di kelas (bukan hanya poin/singkatan).
          5. ILUSTRASI ATAU DIAGRAM GAMBAR: Berikan deskripsi gambar pendukung yang kaya dengan format "" yang disisipkan di sela-sela pembahasan materi.
          6. Skenario Langkah Pembelajaran (Pendahuluan, Inti dengan sintaks model pembelajaran, Penutup).
          7. Rubrik Asesmen Penilaian dalam format tabel HTML.
          8. Lembar Pengesahan Tanda Tangan untuk Kepala Sekolah (${namaKepsek} - ${idKepsek}) dan Guru (${namaGuru} - ${idGuru}).
        `;
        break;
      case 'soal':
        taskContext = `
          Buatkan Kisi-Kisi Soal, Naskah Soal, Kunci Jawaban, dan Pembahasan untuk Pokok Materi: ${pokokMateri} (Mata Pelajaran: ${mapel}, Kurikulum: ${kurikulum}).
          Integrasikan pula pembentukan Profil Pelajar Pancasila: ${selectedProfilesList}.
          Wajib menyertakan tanda tangan Guru Penguji (${namaGuru}) dan Kepala Sekolah (${namaKepsek}) di bagian bawah lembar penutup.
        `;
        break;
      default:
        taskContext = `
          Buatkan perangkat administrasi ${activeTab} untuk mata pelajaran ${mapel} dengan Pokok Materi: ${pokokMateri} (Kurikulum: ${kurikulum}).
          Dukung pembentukan karakter siswa: ${selectedProfilesList}.
          Pastikan menyertakan identitas sekolah ${namaSekolah}, guru (${namaGuru}), dan Kepala Sekolah (${namaKepsek}) di lembar tanda tangan.
        `;
    }

    return `
      Anda adalah "KANG MUKH ASISTEN", asisten expert administrasi dan asesmen guru Indonesia.
      Hasilkan dokumen berkualitas tinggi dengan parameter berikut:
      - Nama Sekolah: ${namaSekolah}
      - Mata Pelajaran: ${mapel}
      - Pokok Materi: ${pokokMateri}
      - Kurikulum: ${kurikulum}
      - Jenjang/Kelas: ${jenjang} / Kelas ${kelas}
      - Alokasi Waktu: ${jamPertemuan}
      - Profil Pelajar Pancasila yang Dipilih: ${selectedProfilesList}
      - Nama Guru: ${namaGuru} (${idGuru})
      - Nama Kepala Sekolah: ${namaKepsek} (${idKepsek})
      - Referensi CP: ${cp}
      - Pembahasan materi ajar di RPP harus menyertakan visual pendukung seperti bagan konsep berbasis tulisan       - Instruksi Tambahan: ${promptText}

      TUGAS: ${taskContext}

      ATURAN KELUARAN WAJIB:
      1. Hanya kirimkan kode HTML bersih tanpa markdown backtick \`\`\`html atau \`\`\`.
      2. Gunakan tabel HTML tebal-tipis hitam untuk struktur rubrik atau daftar nilai.
      3. Uraian materi ajar pokok materi ${pokokMateri} WAJIB ditulis lengkap, bukan ringkasan atau instruksi dalam tanda kurung.
    `;
  };

  const handleGenerate = async () => {
    if (!jenjang || !mapel || !pokokMateri || !namaSekolah) {
      setError("Mohon isi Nama Sekolah, Mata Pelajaran, Pokok Materi, dan Jenjang Pendidikan terlebih dahulu.");
      return;
    }
    
    setLoading(true);
    setError('');
    setResultHTML('');

    try {
      const finalPrompt = constructPrompt();
      const result = await callGeminiAPI(finalPrompt);
      if (result) {
        setResultHTML(result);
        setEngineStatus('Optimal (Cloud AI)');
        triggerNotification('Dokumen berhasil disusun!');
      } else {
        throw new Error("Empty result");
      }
    } catch (err) {
      const localHTML = generateLocalResponse(activeTab, mapel, pokokMateri, namaSekolah, jenjang, kelas, kurikulum, promptText);
      setResultHTML(localHTML);
      setEngineStatus('Cadangan (Local Engine)');
      triggerNotification('Dokumen instan berhasil disusun menggunakan Mode Lokal!');
    } finally {
      setLoading(false);
    }
  };

  const callGeminiAPI = async (promptText) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      systemInstruction: { parts: [{ text: "Anda adalah Ai Kang Mukh. Output Anda adalah dokumen HTML siap cetak yang rapi." }] }
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("API Network issue");
      const data = await response.json();
      let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
         text = text.replace(/```html/g, '').replace(/```/g, '').trim();
      }
      return text;
    } catch (e) {
      return null;
    }
  };

  // Export to MS Word calibrated to Folio (F4) Size
  const exportToWord = () => {
    if (!resultHTML) return;
    const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Dokumen Administrasi F4</title>
        <style>
          @page { 
            size: 21.5cm 33.0cm; 
            margin: 2cm 2cm 2cm 2cm; 
          } 
          body { 
            font-family: Arial, sans-serif; 
            font-size: 11pt; 
            line-height: 1.5;
            color: #000;
          } 
          table { 
            border-collapse: collapse; 
            width: 100%; 
          } 
          table, th, td { 
            border: 0.5pt solid #000000; 
          } 
          th { 
            background: #f2f2f2; 
            padding: 6pt; 
            font-weight: bold; 
          } 
          td { 
            padding: 6pt; 
          }
        </style>
      </head>
      <body>
    `;
    const blob = new Blob(['\ufeff', header + resultHTML + "</body></html>"], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeTab.toUpperCase()}_Official_F4_${mapel.replace(/\s+/g, '_')}.doc`;
    link.click();
  };

  // Export to PDF / Print calibrated specifically to F4 Folio Dimensions (215mm x 330mm)
  const exportToPDF = () => {
    if (!resultHTML) return;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Cetak Dokumen F4</title>
          <style>
            @page { 
              size: 215mm 330mm; 
              margin: 20mm; 
            } 
            body { 
              font-family: Arial, sans-serif; 
              font-size: 11pt; 
              line-height: 1.5;
              color: #000;
              padding: 0;
              margin: 0;
            } 
            table { 
              border-collapse: collapse; 
              width: 100%; 
            } 
            table, th, td { 
              border: 1px solid #000000; 
            } 
            th { 
              background: #f5f5f5; 
              padding: 8px; 
              font-weight: bold;
            } 
            td { 
              padding: 8px; 
            }
          </style>
        </head>
        <body>
          ${resultHTML}
          <script>
            window.onload = () => { 
              window.print(); 
              setTimeout(() => { window.close(); }, 500); 
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500/30">
      
      {/* Toast Notification Box */}
      {showNotification && (
        <div className="fixed bottom-5 right-5 z-50 bg-gray-900 border border-indigo-500 text-indigo-300 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 max-w-sm animate-in fade-in slide-in-from-bottom-5">
          <SparklesIcon className="w-5 h-5 text-indigo-400 flex-shrink-0 animate-pulse" />
          <span className="text-xs font-semibold">{notificationMsg}</span>
        </div>
      )}

      {/* App Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-lg shadow-md shadow-indigo-600/20">
              <GraduationCapIcon className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent tracking-wide">
                Ai Kang Mukh
              </h1>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Asisten Administrasi & Asesmen Guru</p>
            </div>
          </div>
          <button onClick={loadDemoData} className="px-2.5 py-1.5 text-[11px] bg-gray-800 border border-gray-700 hover:border-indigo-500/50 hover:text-indigo-400 transition-all rounded-lg font-bold text-gray-200 flex items-center gap-1">
            <SparklesIcon className="w-3.5 h-3.5" /> Muat Contoh Demo
          </button>
        </div>
      </header>

      {/* Engine Status Bar */}
      <div className="bg-indigo-950/25 border-b border-indigo-900/40 py-2 px-4 text-center text-xs text-indigo-300 font-semibold">
        Status Engine: <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{engineStatus}</span>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Form Fields */}
        <div className="w-full lg:w-5/12 flex flex-col gap-6">
          
          {/* Navigation/Tabs */}
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-2 gap-2 shadow-lg">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setResultHTML(generateLocalResponse(tab, mapel, pokokMateri, namaSekolah, jenjang, kelas, kurikulum, promptText));
                }}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/40 shadow-inner' : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Configuration Form */}
          <div className="bg-gray-900 rounded-xl border border-gray-800 shadow-lg p-6 flex flex-col gap-4 animate-in fade-in duration-300">
            <div className="flex items-center gap-2 border-b border-gray-800 pb-2">
              <SettingsIcon className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-semibold text-gray-100">Parameter Administrasi Resmi (F4 Ready)</h2>
            </div>

            {/* Input Nama Sekolah */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-400">Nama Sekolah / Instansi Pendidikan</label>
              <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={namaSekolah} onChange={(e) => setNamaSekolah(e.target.value)} placeholder="Contoh: SMA Negeri 1 Nusantara" />
            </div>

            {/* Grid Mapel & Pokok Materi */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Mata Pelajaran</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={mapel} onChange={(e) => setMapel(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Pokok Materi</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" placeholder="E.g., Hukum Newton, Sel, dll..." value={pokokMateri} onChange={(e) => setPokokMateri(e.target.value)} />
              </div>
            </div>

            {/* Grid Kurikulum & Jam */}
            <div className="grid grid-cols-2 gap-3 border-t border-gray-800/60 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Pilihan Kurikulum</label>
                <select className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={kurikulum} onChange={(e) => setKurikulum(e.target.value)}>
                  <option value="Kurikulum Merdeka">Kurikulum Merdeka (Modul Ajar)</option>
                  <option value="Kurikulum 2013">Kurikulum 2013 (RPP Konvensional)</option>
                  <option value="Deep Learning">Deep Learning (Joyful & Meaningful)</option>
                  <option value="Kurikulum Berbasis Cinta">Kurikulum Berbasis Cinta (Humanis)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Alokasi Waktu / Pertemuan</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" placeholder="Contoh: 2 x 45 Menit" value={jamPertemuan} onChange={(e) => setJamPertemuan(e.target.value)} />
              </div>
            </div>

            {/* 8 Profil Pelajar Pancasila Selection Checklist */}
            <div className="border-t border-gray-800/60 pt-2.5">
              <label className="text-xs font-semibold text-indigo-400 block mb-1.5">8 Profil Pelajar Pancasila / Nilai Karakter (Bisa Pilih Banyak):</label>
              <div className="grid grid-cols-2 gap-2 bg-gray-950 p-3 rounded-lg border border-gray-800">
                {Object.entries(profiles).map(([name, checked]) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => handleProfileToggle(name)}
                    className={`flex items-center gap-1.5 text-left p-1 rounded transition-all ${
                      checked ? 'text-indigo-400 font-medium' : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
                      checked ? 'bg-indigo-600/25 border-indigo-500' : 'border-gray-700'
                    }`}>
                      {checked && <CheckIcon className="w-3 h-3 text-indigo-400" />}
                    </div>
                    <span className="text-[10px] sm:text-xs truncate">{name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Data Guru */}
            <div className="grid grid-cols-2 gap-3 border-t border-gray-800/60 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Nama Guru + Gelar</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={namaGuru} onChange={(e) => setNamaGuru(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">NIP / NUPTK / NIY Guru</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" placeholder="NIP. 1993..." value={idGuru} onChange={(e) => setIdGuru(e.target.value)} />
              </div>
            </div>

            {/* Grid Data Kepala Sekolah */}
            <div className="grid grid-cols-2 gap-3 border-t border-gray-800/60 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Nama Kepala Sekolah + Gelar</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={namaKepsek} onChange={(e) => setNamaKepsek(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">NIP / NUPTK / NIY Kepsek</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" placeholder="NIP. 1978..." value={idKepsek} onChange={(e) => setIdKepsek(e.target.value)} />
              </div>
            </div>

            {/* Jenjang & Kelas */}
            <div className="grid grid-cols-2 gap-3 border-t border-gray-800/60 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Jenjang</label>
                <select className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={jenjang} onChange={handleJenjangChange}>
                  <option value="SD">SD / Sederajat</option>
                  <option value="SMP">SMP / Sederajat</option>
                  <option value="SMA">SMA / Sederajat</option>
                  <option value="SMK">SMK / MAK</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400">Kelas</label>
                <select className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 outline-none focus:ring-1 focus:ring-indigo-500" value={kelas} onChange={(e) => setKelas(e.target.value)}>
                  {jenjang && kelasOptions[jenjang].map(k => <option key={k} value={k}>Kelas {k}</option>)}
                </select>
              </div>
            </div>

            {/* Capaian Pembelajaran */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-400">Capaian Pembelajaran (CP) / Tema Pokok</label>
              <textarea className="w-full h-20 bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 resize-none outline-none focus:ring-1 focus:ring-indigo-500" value={cp} onChange={(e) => setCp(e.target.value)} />
            </div>

            {/* Custom Prompt */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-400">Instruksi Khusus Tambahan</label>
              <textarea className="w-full h-16 bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-200 resize-none outline-none focus:ring-1 focus:ring-indigo-500" value={promptText} onChange={(e) => setPromptText(e.target.value)} />
            </div>

            {/* Submit Button */}
            <button onClick={handleGenerate} disabled={loading} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2">
              {loading ? "Sedang Menyusun Berkas..." : "Susun Dokumen Resmi (F4)"}
            </button>
          </div>
        </div>

        {/* Right Column: Instant Document Live Preview */}
        <div className="w-full lg:w-7/12 flex flex-col min-h-[500px]">
          <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-xl flex flex-col h-full overflow-hidden flex-1 relative">
            <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 z-10">
              <h3 className="font-semibold text-gray-100 text-xs">Lembar Pratinjau Kertas F4 (Folio)</h3>
              <div className="flex gap-2">
                <button onClick={exportToWord} disabled={!resultHTML || loading} className="px-3 py-1.5 bg-blue-600/10 text-blue-400 rounded-md text-xs font-semibold border border-blue-600/20">MS Word (F4)</button>
                <button onClick={exportToPDF} disabled={!resultHTML || loading} className="px-3 py-1.5 bg-emerald-600/10 text-emerald-400 rounded-md text-xs font-semibold border border-emerald-600/20">Cetak / PDF (F4)</button>
              </div>
            </div>

            {/* Preview Sheet Renderer */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-white text-black min-h-[450px]">
              {loading ? (
                <div className="h-full min-h-[350px] flex flex-col items-center justify-center text-gray-500 gap-3">
                  <div className="p-3.5 bg-indigo-600/10 rounded-full animate-bounce">
                    <GraduationCapIcon className="h-10 w-10 text-indigo-500" />
                  </div>
                  <p className="font-semibold text-sm animate-pulse text-gray-700">Ai Kang Mukh sedang memproses draf dokumen kedinasan...</p>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-black">
                  <style dangerouslySetInnerHTML={{ __html: `
                    .prose table { width: 100% !important; border-collapse: collapse !important; margin: 12px 0 !important; }
                    .prose table, .prose th, .prose td { border: 1px solid #000000 !important; }
                    .prose th { background-color: #f3f4f6 !important; font-weight: bold !important; padding: 6px !important; text-align: center; font-size: 10pt !important; color: #000 !important; }
                    .prose td { padding: 6px !important; font-size: 10pt !important; vertical-align: top !important; color: #000 !important; }
                    .prose h1 { font-size: 16pt !important; text-align: center !important; font-weight: bold !important; text-transform: uppercase !important; color: #000 !important; margin-bottom: 5px !important; }
                    .prose h2 { font-size: 12pt !important; font-weight: bold !important; border-bottom: 1.5px solid #000000 !important; margin-top: 20px !important; padding-bottom: 3px !important; color: #000 !important; }
                    .prose p, .prose li { text-align: justify !important; margin-bottom: 6px !important; color: #000 !important; }
                  `}} />
                  <div dangerouslySetInnerHTML={{ __html: resultHTML }} />
                </div>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

const tabs = [
  { id: 'rpp', label: 'RPP / Modul Ajar' },
  { id: 'soal', label: 'Naskah Soal & Kunci' },
  { id: 'ice_breaking', label: 'Ice Breaking Kelas' },
  { id: 'game', label: 'Game Edukasi' },
  { id: 'nilai', label: 'Format Olah Nilai' },
  { id: 'tujuan', label: 'TP & ATP Sistematis' },
  { id: 'analisa', label: 'Analisa & Diferensiasi' }
];
