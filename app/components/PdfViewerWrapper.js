'use client';

import dynamic from 'next/dynamic';

const PdfViewer = dynamic(() => import('./PdfViewer'), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '3rem', textAlign: 'center', color: '#94A3B8' }}>
      Loading PDF viewer...
    </div>
  ),
});

export default function PdfViewerWrapper({ pdfPath, districtName }) {
  return <PdfViewer pdfPath={pdfPath} districtName={districtName} />;
}
