import logo from './logo.svg';
import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import TeachBoard from './TeachBoard';
import AdmidCard from './AdmidCard';
import Chap_App from './Chap-App';
import Announcement from './Announcement';
import Admit from './Admit';
import CreateAnnouncement from './CreateAnnouncement';
import EditAnnouncement from './EditAnnouncement';
import Lession from './Lession';
import CreateAssignment from './CreateAssignement';
import AddLesson from './AddLession';
import Time_Table from './TimeTable';
import Topics from './Topoics'
import AddTopics from './AddTopics';
import ViewAssignment from './ViewAssignement';
import Exam from './Exam';
import Attendence from './Attendence';
import Attendence_form from './Attendence-form';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<TeachBoard />} />
          <Route path='/admidcard' element={<AdmidCard />}></Route>
          <Route path='/lession' element={<Lession/>}></Route>
          <Route path='createAssignment' element={< CreateAssignment/>}></Route>
          <Route path='/admit' element={<Admit/>}></Route>
          <Route path='/addLession' element={<AddLesson />}></Route>
          <Route path='/createAnnouncement' element={< CreateAnnouncement/>}></Route>
          <Route path='editAnnouncement' element={<EditAnnouncement/>}></Route>
          <Route path='/chap-app' element={< Chap_App/>}></Route>
          <Route path='/announcement'element={< Announcement/>}></Route>
          <Route path='/timetable' element={<Time_Table/>}></Route>
          |<Route path='/topic' element={<Topics/>}></Route>
          <Route path='/addTopic' element={<AddTopics/>}></Route>
          <Route path='/view-assignment' element={<ViewAssignment/>}></Route>
          <Route path='/exam' element={<Exam />}></Route>
          <Route path='/attendance' element={<Attendence/>}></Route>
          <Route path='/attendance-form' element={<Attendence_form/>}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;