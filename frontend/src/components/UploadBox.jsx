import { useRef, useState } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

import {
  FaCloudUploadAlt,
  FaFilePdf
} from "react-icons/fa";

import { uploadDocument } from "../services/api";

export default function UploadBox() {

  const router = useRouter();

  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {

    const selected = e.target.files[0];

    if (!selected) {

      setFile(null);

      return;

    }

    if (selected.type !== "application/pdf") {

      toast.error("Only PDF files are allowed.");

      e.target.value = "";

      return;

    }

    const maxSize = 50 * 1024 * 1024;

    if (selected.size > maxSize) {

      toast.error("Maximum file size is 50 MB.");

      e.target.value = "";

      return;

    }

    setFile(selected);

  };

  const upload = async () => {

    if (loading) return;

    if (!file) {

      toast.error("Please select a PDF.");

      return;

    }

    try {

      setLoading(true);

      const result = await uploadDocument(file);

      toast.success(

        result?.message ||

        "PDF uploaded successfully."

      );

      setFile(null);

      if (fileInputRef.current) {

        fileInputRef.current.value = "";

      }

      router.replace(router.asPath);

    } catch (err) {

      console.error(err);

      toast.error(

        err?.response?.data?.detail ||

        "Failed to upload PDF."

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="upload-container">

      <label className="upload-area">

        <input

          ref={fileInputRef}

          type="file"

          accept=".pdf"

          hidden

          onChange={handleFileChange}

        />

        <FaCloudUploadAlt size={45} />

        <h3>Upload PDF</h3>

        <p>

          {

            file

              ? file.name

              : "Click here to browse"

          }

        </p>

      </label>

      {

        file && (

          <div className="selected-file">

            <FaFilePdf

              color="#ef4444"

              size={22}

            />

            <span>

              {file.name}

            </span>

          </div>

        )

      }

      <button

        className="upload-btn"

        onClick={upload}

        disabled={loading || !file}

      >

        {

          loading

            ? "Uploading..."

            : "Upload PDF"

        }

      </button>

    </div>

  );

}