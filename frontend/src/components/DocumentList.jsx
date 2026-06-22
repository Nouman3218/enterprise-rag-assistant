import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  FaFilePdf,
  FaTrash,
  FaEye,
  FaSpinner
} from "react-icons/fa";

import {
  getDocuments,
  deleteDocument
} from "../services/api";

export default function DocumentList() {

  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deleting, setDeleting] = useState("");

  useEffect(() => {

    loadDocuments();

  }, []);

  const loadDocuments = async () => {

    try {

      setLoading(true);

      const result = await getDocuments();

      setDocuments(result?.documents || []);

    } catch (err) {

      console.error(err);

      toast.error("Unable to load documents.");

    } finally {

      setLoading(false);

    }

  };

  const removeDocument = async (filename) => {

    if (deleting) return;

    const confirmDelete = window.confirm(

      `Delete "${filename}"?`

    );

    if (!confirmDelete) return;

    try {

      setDeleting(filename);

      await deleteDocument(filename);

      toast.success("Document deleted successfully.");

      setDocuments((prev) =>

        prev.filter((doc) => doc !== filename)

      );

    } catch (err) {

      console.error(err);

      toast.error(

        err?.response?.data?.detail ||

        "Delete failed."

      );

    } finally {

      setDeleting("");

    }

  };

  return (

    <div className="document-list">

      <h3>📄 Documents</h3>

      {

        loading ? (

          <div className="empty-documents">

            <FaSpinner
              className="spin"
              size={32}
            />

            <p>Loading documents...</p>

          </div>

        ) : documents.length === 0 ? (

          <div className="empty-documents">

            <FaFilePdf size={45} />

            <p>No PDFs uploaded yet.</p>

          </div>

        ) : (

          documents.map((doc) => (

            <div

              key={doc}

              className="document-item"

            >

              <div className="document-info">

                <FaFilePdf

                  color="#ef4444"

                  size={20}

                />

                <span>

                  {doc}

                </span>

              </div>

              <div className="document-actions">

                <button

                  className="view-btn"

                  title="Preview (Coming Soon)"

                  disabled

                >

                  <FaEye />

                </button>

                <button

                  className="delete-btn"

                  title="Delete"

                  disabled={deleting === doc}

                  onClick={() =>

                    removeDocument(doc)

                  }

                >

                  {

                    deleting === doc

                      ? <FaSpinner className="spin" />

                      : <FaTrash />

                  }

                </button>

              </div>

            </div>

          ))

        )

      }

    </div>

  );

}