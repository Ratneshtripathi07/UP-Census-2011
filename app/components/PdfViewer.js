'use client';

import { useState, useCallback, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import styles from './PdfViewer.module.css';

// Set pdf.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PdfViewer({ pdfPath, districtName }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [loading, setLoading] = useState(true);
  const [jumpTo, setJumpTo] = useState('');
  
  const containerRef = useRef(null);
  const pdfContainerRef = useRef(null);

  const onDocumentLoadSuccess = useCallback(({ numPages: total }) => {
    setNumPages(total);
    setLoading(false);
  }, []);

  const changePage = (newPage) => {
    setPageNumber(newPage);
    // Reset scroll of the PDF container to avoid the page jumping down 
    // when a new page renders and the height temporarily collapses
    if (pdfContainerRef.current) {
      pdfContainerRef.current.scrollTop = 0;
    }
  };

  const goToPrev = () => changePage(Math.max(1, pageNumber - 1));
  const goToNext = () => changePage(Math.min(numPages || 1, pageNumber + 1));
  const zoomIn = () => setScale((s) => Math.min(3, s + 0.2));
  const zoomOut = () => setScale((s) => Math.max(0.5, s - 0.2));
  const resetZoom = () => setScale(1.0);

  const handleJump = (e) => {
    e.preventDefault();
    const page = parseInt(jumpTo, 10);
    if (!isNaN(page) && page >= 1 && page <= (numPages || 1)) {
      changePage(page);
    }
    setJumpTo('');
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  if (!pdfPath) {
    return (
      <div className={styles.pdfSection}>
        <div className={styles.pdfHeader}>
          <h3 className={styles.pdfTitle}>
            <span className={styles.pdfTitleIcon}>📄</span>
            District Census Handbook
          </h3>
        </div>
        <div className={styles.comingSoon}>
          <div className={styles.comingSoonIcon}>📋</div>
          <div className={styles.comingSoonTitle}>PDF Coming Soon</div>
          <div className={styles.comingSoonText}>
            The District Census Handbook for {districtName} will be uploaded shortly.
            Census data and statistics are already available above.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pdfSection} ref={containerRef}>
      <div className={styles.pdfHeader}>
        <h3 className={styles.pdfTitle}>
          <span className={styles.pdfTitleIcon}>📄</span>
          District Census Handbook — {districtName}
        </h3>
        <button type="button" className={styles.fullscreenBtn} onClick={toggleFullScreen} title="Toggle Fullscreen">
          ⛶
        </button>
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarGroup}>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={goToPrev}
            disabled={pageNumber <= 1}
            title="Previous Page"
          >
            ◀
          </button>
          <span className={styles.pageInfo}>
            Page {pageNumber} of {numPages || '...'}
          </span>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={goToNext}
            disabled={pageNumber >= (numPages || 1)}
            title="Next Page"
          >
            ▶
          </button>
        </div>

        <div className={styles.divider}></div>

        <form onSubmit={handleJump} className={styles.jumpForm}>
           <input 
             type="number" 
             className={styles.jumpInput} 
             placeholder="Go to..." 
             value={jumpTo}
             onChange={(e) => setJumpTo(e.target.value)}
             min={1}
             max={numPages || 1}
           />
           <button type="submit" className={styles.jumpBtn}>Go</button>
        </form>

        <div className={styles.divider}></div>

        <div className={styles.toolbarGroup}>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={zoomOut}
            disabled={scale <= 0.5}
            title="Zoom Out"
          >
            −
          </button>
          <span className={styles.zoomInfo}>{Math.round(scale * 100)}%</span>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={zoomIn}
            disabled={scale >= 3}
            title="Zoom In"
          >
            +
          </button>
          <button
            type="button"
            className={styles.toolbarBtn}
            onClick={resetZoom}
            title="Reset Zoom"
          >
            ↺
          </button>
        </div>
      </div>

      {/* PDF Document */}
      <div className={styles.pdfContainer} ref={pdfContainerRef}>
        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <span>Loading document...</span>
          </div>
        )}
        <Document
          file={pdfPath}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <span>Loading document...</span>
            </div>
          }
          error={
            <div className={styles.loading}>
              <span>⚠️ Failed to load PDF. Please try refreshing the page.</span>
            </div>
          }
        >
          <div className={styles.pdfPage}>
            <Page
              pageNumber={pageNumber}
              scale={scale}
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </div>
        </Document>
      </div>
    </div>
  );
}
