import React, { useState } from 'react';
import { UploadCloud, CheckCircle, ListTodo } from 'lucide-react';
import './Tasks.css';

const Tasks = () => {
  const [tasks] = useState([
    { id: 1, title: 'Follow Instagram Page', instructions: 'Click the link, follow the page, and upload a screenshot.', amount: 50, type: 'image' },
    { id: 2, title: 'Leave Google Review', instructions: 'Search our business on Google, leave a 5-star review, and paste the link here.', amount: 100, type: 'link' }
  ]);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Task proof submitted successfully!');
    setSelectedTask(null);
  };

  return (
    <div className="tasks-container animate-slide-down">
      <div className="header-section">
        <h1>Available Tasks</h1>
        <p className="subtitle">Complete these tasks to earn more money.</p>
      </div>

      <div className="tasks-layout">
        <div className="tasks-list-panel glass-container">
          {tasks.map(task => (
             <div 
               key={task.id} 
               className={`task-card ${selectedTask?.id === task.id ? 'active' : ''}`}
               onClick={() => setSelectedTask(task)}
             >
               <div className="task-header">
                 <h3>{task.title}</h3>
                 <span className="reward-badge">KES {task.amount}</span>
               </div>
               <p className="task-preview">{task.instructions.substring(0, 50)}...</p>
             </div>
          ))}
        </div>

        <div className="task-detail-panel glass-container">
          {selectedTask ? (
            <div className="task-detail-content">
              <div className="detail-header">
                <h2>{selectedTask.title}</h2>
                <div className="reward-tag">KES {selectedTask.amount}</div>
              </div>
              
              <div className="instructions-box">
                <h4>Instructions:</h4>
                <p>{selectedTask.instructions}</p>
              </div>

              <div className="submission-form">
                <h4>Submit Proof</h4>
                <form onSubmit={handleSubmit}>
                  {selectedTask.type === 'link' || selectedTask.type === 'text' ? (
                     <div className="form-group">
                       <input type="text" placeholder="Paste your link or text here..." required />
                     </div>
                  ) : (
                     <div className="upload-box">
                       <UploadCloud size={32} />
                       <p>Click or drag to upload screenshot</p>
                       <input type="file" required />
                     </div>
                  )}
                  <button type="submit" className="submit-btn"><CheckCircle size={18} /> Submit Task</button>
                </form>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <ListTodo size={48} className="text-gray-400" />
              <p>Select a task to view details and submit proof</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
