import { FaBookOpen, FaFilePdf } from "react-icons/fa";

export default function Source({ source }) {

  if (!Array.isArray(source) || source.length === 0) {

    return null;

  }

  // Remove duplicate sources
  const uniqueSources = [];

  const seen = new Set();

  source.forEach((item) => {

    const key = `${item.source || item.filename}-${item.chunk_id ?? ""}`;

    if (!seen.has(key)) {

      seen.add(key);

      uniqueSources.push(item);

    }

  });

  return (

    <div className="sources">

      <h3>

        <FaBookOpen />

        <span style={{ marginLeft: "8px" }}>

          Sources

        </span>

      </h3>

      {

        uniqueSources.map((item, index) => (

          <div

            key={`${item.source || item.filename}-${index}`}

            className="source-card"

          >

            <FaFilePdf
              color="#ef4444"
              size={18}
            />

            <div className="source-info">

              <div className="source-name">

                {

                  item.source ||

                  item.filename ||

                  "Unknown Document"

                }

              </div>

              {

                item.chunk_id !== undefined && (

                  <small>

                    Chunk #{item.chunk_id}

                  </small>

                )

              }

            </div>

          </div>

        ))

      }

    </div>

  );

}