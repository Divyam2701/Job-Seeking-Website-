// eslint-disable-next-line no-unused-vars
import React from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './components/Home/Home';
import Jobs from './components/Job/Jobs';
import JobDetails from './components/Job/JobDetails';
import MyJobs from './components/Job/MyJobs';
import PostJobs from './components/Job/PostJob';
import Application from './components/Application/Application';
import MyApplications from './components/Application/MyApplications';
import NotFound from './components/NotFound/NotFound';
import { Toaster } from "react-hot-toast";

const App = () => {
    return (
        <>
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/jobs/:id" element={<JobDetails />} />
                    <Route path="/jobs/new" element={<PostJobs />} />
                    <Route path="/jobs/mine" element={<MyJobs />} />
                    <Route path="/apply/:id" element={<Application />} />
                    <Route path="/applications" element={<MyApplications />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
                <Toaster />
            </Router>
        </>
    )
}
export default App;
