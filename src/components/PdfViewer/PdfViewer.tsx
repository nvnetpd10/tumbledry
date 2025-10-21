import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from "react";
import { Document, Page } from "react-pdf";
import { pdfjs } from "react-pdf";
// import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
// import 'react-pdf/dist/esm/Page/TextLayer.css';

// Correctly set the worker source
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const PDFViewer = forwardRef(({ fileUrl }, ref) => {
  const [numPages, setNumPages] = useState(null);
  const [error, setError] = useState(null); // State for handling errors
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [pdfData, setPdfData] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetch(fileUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch PDF");
        }
        return response.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        setPdfData(blobUrl);
      })
      .catch(error => console.error(error));
  }, [fileUrl]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setError(null); // Clear error if loading is successful
  };

  const onDocumentLoadError = error => {
    console.error("Failed to load PDF:", error);
    setError("Failed to load PDF. Please check the file URL.");
  };
  useImperativeHandle(ref, () => ({
    printPDF: handlePrint
  }));

  const handlePrint = () => {
    if (iframeRef.current) {
      iframeRef.current.focus();
      iframeRef.current.contentWindow?.print();
    }
  };
  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {fileUrl && (
        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
        >
          {numPages &&
            Array.from(new Array(numPages), (el, index) => (
              <Page key={`page_${index + 1}`} pageNumber={index + 1} />
            ))}
        </Document>
      )}

      {pdfData && (
        <iframe
          ref={iframeRef}
          src={pdfData}
          style={{ display: "none" }}
          title="PDF Print Frame"
        />
      )}
    </div>
  );
});

export default PDFViewer;
