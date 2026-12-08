/* eslint-disable no-unused-vars */
import React, { useContext, useEffect, useState } from "react";
import {Context} from "../../main";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Jobs = () => {
    const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/job/getall", {
        params: { page, limit: 9 },
        withCredentials: true,
      })
      .then((res) => {
        setJobs(res.data);
        setTotalPages(res.data.totalPages || 1);
      })
      .catch((error) => {
        console.log(error.response?.data?.message || error);
      });
  }, [page]);
  if (!isAuthorized) {
    navigateTo("/login");
  }
    return(
        
    <section className="jobs page">
      <div className="container">
        <h1>ALL AVAILABLE JOBS</h1>
        <div className="banner">
          {jobs.jobs &&
            jobs.jobs.map((element) => {
              return (
                <div className="card" key={element._id}>
                  <p>{element.title}</p>
                  <p>{element.category}</p>
                  <p>{element.country}</p>
                  <Link to={`/job/${element._id}`}>Job Details</Link>
                </div>
              );
            })}
        </div>
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>

    );
};

export default Jobs
