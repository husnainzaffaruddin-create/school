document.addEventListener('DOMContentLoaded', () => {
    // Tab Switching Logic for Dashboard
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');
            if (!tabId) return; // Exit if logout or other link

            // Remove active class from all items and tabs
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to selected item and tab
            item.classList.add('active');
            const targetTab = document.getElementById(tabId);
            if (targetTab) targetTab.classList.add('active');
        });
    });

    // Mock Data and Dynamic Initialization
    initAttendance();
    initStudents();
    initResults();
    initTimetable();
    initFees();
});

// Mock Database for Students
let students = [
    { id: 'ST001', name: 'Ahmed Raza', class: '10-A', status: 'Active' },
    { id: 'ST002', name: 'Sara Khan', class: '10-B', status: 'Active' },
    { id: 'ST003', name: 'Zainab Ali', class: '9-C', status: 'Active' }
];

function initStudents() {
    const studentsTab = document.getElementById('students');
    if (!studentsTab) return;

    renderStudents();
}

function renderStudents() {
    const studentsTab = document.getElementById('students');
    studentsTab.innerHTML = `
        <header style="margin-bottom: 40px; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <h1 style="font-size: 2.5rem;">Student Management</h1>
                <p style="color: var(--text-muted);">Manage admissions, records, and student departures.</p>
            </div>
            <button class="btn-premium" onclick="showAddStudentForm()">+ New Admission</button>
        </header>

        <div id="studentFormContainer" style="display: none; margin-bottom: 30px;" class="glass-card">
            <div style="padding: 30px;">
                <h3>New Admission Form</h3>
                <form id="addStudentForm" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                    <input type="text" id="stdName" placeholder="Full Name" class="glass-card" style="padding: 12px; color: white; border: 1px solid var(--border-glass);" required>
                    <input type="text" id="stdId" placeholder="Roll Number (e.g. ST004)" class="glass-card" style="padding: 12px; color: white; border: 1px solid var(--border-glass);" required>
                    <select id="stdClass" class="glass-card" style="padding: 12px; color: white;">
                        <option>10-A</option>
                        <option>10-B</option>
                        <option>9-C</option>
                    </select>
                    <div style="display: flex; gap: 10px;">
                        <button type="submit" class="btn-premium" style="flex: 1;">Save Record</button>
                        <button type="button" class="btn-premium" style="background: #ef4444; flex: 1;" onclick="hideAddStudentForm()">Cancel</button>
                    </div>
                </form>
            </div>
        </div>

        <div class="glass-card" style="padding: 30px;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="text-align: left; color: var(--text-muted); border-bottom: 1px solid var(--border-glass);">
                        <th style="padding: 15px;">Roll No</th>
                        <th style="padding: 15px;">Name</th>
                        <th style="padding: 15px;">Class</th>
                        <th style="padding: 15px;">Status</th>
                        <th style="padding: 15px;">Actions</th>
                    </tr>
                </thead>
                <tbody id="studentsTableBody">
                    ${students.map(s => `
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <td style="padding: 15px;">#${s.id}</td>
                            <td style="padding: 15px;">${s.name}</td>
                            <td style="padding: 15px;">${s.class}</td>
                            <td style="padding: 15px;"><span style="color: var(--secondary-color);">${s.status}</span></td>
                            <td style="padding: 15px;">
                                <button onclick="deleteStudent('${s.id}')" style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #ef4444; padding: 5px 12px; border-radius: 8px; cursor: pointer;">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    const form = document.getElementById('addStudentForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const newStd = {
                id: document.getElementById('stdId').value,
                name: document.getElementById('stdName').value,
                class: document.getElementById('stdClass').value,
                status: 'Active'
            };
            students.push(newStd);
            renderStudents();
            renderFees(); // Update fees table too
        };
    }
}

window.showAddStudentForm = () => {
    document.getElementById('studentFormContainer').style.display = 'block';
};

window.hideAddStudentForm = () => {
    document.getElementById('studentFormContainer').style.display = 'none';
};

window.deleteStudent = (id) => {
    if (confirm('Are you sure you want to remove this student?')) {
        students = students.filter(s => s.id !== id);
        renderStudents();
        renderFees(); // Update fees table too
    }
};

function initAttendance() {
    const attendanceTab = document.getElementById('attendance');
    if (!attendanceTab) return;

    attendanceTab.innerHTML = `
        <header style="margin-bottom: 40px;">
            <h1 style="font-size: 2.5rem;">Attendance Tracking</h1>
            <p style="color: var(--text-muted);">Mark and monitor student attendance for all classes.</p>
        </header>

        <div class="glass-card" style="padding: 30px; margin-bottom: 30px;">
            <div style="display: flex; gap: 20px; margin-bottom: 30px;">
                <select class="glass-card" style="padding: 10px; color: white;">
                    <option>Select Class</option>
                    <option>10-A</option>
                    <option>10-B</option>
                    <option>11-C</option>
                </select>
                <input type="date" class="glass-card" style="padding: 10px; color: white;" value="${new Date().toISOString().split('T')[0]}">
                <button class="btn-premium">Filter</button>
            </div>

            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="text-align: left; color: var(--text-muted); border-bottom: 1px solid var(--border-glass);">
                        <th style="padding: 15px;">Student ID</th>
                        <th style="padding: 15px;">Name</th>
                        <th style="padding: 15px;">Status</th>
                        <th style="padding: 15px;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 15px;">#ST001</td>
                        <td style="padding: 15px;">Ahmed Raza</td>
                        <td style="padding: 15px;"><span style="color: var(--secondary-color);">Present</span></td>
                        <td style="padding: 15px;"><button style="background: none; border: 1px solid var(--border-glass); color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Edit</button></td>
                    </tr>
                    <tr>
                        <td style="padding: 15px;">#ST002</td>
                        <td style="padding: 15px;">Sara Khan</td>
                        <td style="padding: 15px;"><span style="color: #ef4444);">Absent</span></td>
                        <td style="padding: 15px;"><button style="background: none; border: 1px solid var(--border-glass); color: white; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Edit</button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function initResults() {
    const resultsTab = document.getElementById('results');
    if (!resultsTab) return;

    resultsTab.innerHTML = `
        <header style="margin-bottom: 40px;">
            <h1 style="font-size: 2.5rem;">Examination Results</h1>
            <p style="color: var(--text-muted);">Upload and manage academic performance records.</p>
        </header>

        <div class="grid-2" style="margin-bottom: 30px;">
            <div class="glass-card" style="padding: 30px;">
                <h3>Upload New Result</h3>
                <form id="resultForm" style="margin-top: 20px; display: flex; flex-direction: column; gap: 15px;">
                    <input type="text" placeholder="Student Roll Number" class="glass-card" style="padding: 12px; color: white; border: 1px solid var(--border-glass);">
                    <select class="glass-card" style="padding: 12px; color: white;">
                        <option>Mathematics</option>
                        <option>Science</option>
                        <option>English</option>
                    </select>
                    <input type="number" placeholder="Marks Obtained" class="glass-card" style="padding: 12px; color: white; border: 1px solid var(--border-glass);">
                    <button type="submit" class="btn-premium">Submit Result</button>
                </form>
            </div>
            <div class="glass-card" style="padding: 30px;">
                <h3>Class Performance</h3>
                <div style="height: 200px; display: flex; align-items: flex-end; gap: 15px; padding-top: 20px;">
                    <div style="flex: 1; background: var(--primary-color); height: 80%; border-radius: 5px 5px 0 0;"></div>
                    <div style="flex: 1; background: var(--secondary-color); height: 95%; border-radius: 5px 5px 0 0;"></div>
                    <div style="flex: 1; background: var(--accent-color); height: 60%; border-radius: 5px 5px 0 0;"></div>
                    <div style="flex: 1; background: var(--primary-light); height: 75%; border-radius: 5px 5px 0 0;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 0.8rem; color: var(--text-muted);">
                    <span>Math</span><span>Science</span><span>English</span><span>History</span>
                </div>
            </div>
        </div>
    `;
}

function initTimetable() {
    const timetableTab = document.getElementById('timetable');
    if (!timetableTab) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const periods = ['08:00', '09:00', '10:00', '11:00', '12:00'];

    let tableHTML = `
        <header style="margin-bottom: 40px;">
            <h1 style="font-size: 2.5rem;">Academic Timetable</h1>
            <p style="color: var(--text-muted);">Weekly schedule for classes and labs.</p>
        </header>

        <div class="glass-card" style="padding: 30px; overflow-x: auto;">
            <table style="width: 100%; border-collapse: separate; border-spacing: 10px;">
                <thead>
                    <tr>
                        <th style="padding: 15px;">Time</th>
                        ${days.map(day => `<th style="padding: 15px;">${day}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${periods.map(time => `
                        <tr>
                            <td style="padding: 15px; font-weight: 600;">${time}</td>
                            ${days.map(() => `
                                <td style="padding: 15px;">
                                    <div class="glass-card" style="padding: 10px; font-size: 0.8rem; border-left: 4px solid var(--primary-light);">
                                        <strong>Physics</strong><br>
                                        <span style="color: var(--text-muted);">Room 204</span>
                                    </div>
                                </td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    timetableTab.innerHTML = tableHTML;
}

function initFees() {
    const feesTab = document.getElementById('fees');
    if (!feesTab) return;

    renderFees();
}

function renderFees() {
    const feesTab = document.getElementById('fees');
    const months = ['January', 'February', 'March', 'April'];
    const currentMonth = 'February';

    feesTab.innerHTML = `
        <header style="margin-bottom: 40px;">
            <h1 style="font-size: 2.5rem;">Fee Management</h1>
            <p style="color: var(--text-muted);">Track monthly fee collection and payment status.</p>
        </header>

        <div class="grid-2" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 30px;">
            <div class="glass-card" style="padding: 20px; text-align: center;">
                <span style="color: var(--text-muted); font-size: 0.9rem;">Total Collection (Feb)</span>
                <h2 style="font-size: 1.8rem; color: var(--secondary-color);">$12,400</h2>
            </div>
            <div class="glass-card" style="padding: 20px; text-align: center;">
                <span style="color: var(--text-muted); font-size: 0.9rem;">Pending Fees</span>
                <h2 style="font-size: 1.8rem; color: #ef4444;">$3,200</h2>
            </div>
            <div class="glass-card" style="padding: 20px; text-align: center;">
                <span style="color: var(--text-muted); font-size: 0.9rem;">Discount Applied</span>
                <h2 style="font-size: 1.8rem;">$450</h2>
            </div>
        </div>

        <div class="glass-card" style="padding: 30px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px;">
                <h3>Fee Status - ${currentMonth} 2026</h3>
                <div style="display: flex; gap: 10px;">
                    <select class="glass-card" style="padding: 8px 15px; color: white;">
                        ${months.map(m => `<option ${m === currentMonth ? 'selected' : ''}>${m}</option>`).join('')}
                    </select>
                    <button class="btn-premium">Export CSV</button>
                </div>
            </div>

            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="text-align: left; color: var(--text-muted); border-bottom: 1px solid var(--border-glass);">
                        <th style="padding: 15px;">Student</th>
                        <th style="padding: 15px;">Amount</th>
                        <th style="padding: 15px;">Due Date</th>
                        <th style="padding: 15px;">Status</th>
                        <th style="padding: 15px;">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${students.map(s => `
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <td style="padding: 15px;">
                                <strong>${s.name}</strong><br>
                                <small style="color: var(--text-muted);">#${s.id}</small>
                            </td>
                            <td style="padding: 15px;">$150.00</td>
                            <td style="padding: 15px;">Feb 15, 2026</td>
                            <td style="padding: 15px;">
                                <span style="background: rgba(16, 185, 129, 0.1); color: var(--secondary-color); padding: 4px 10px; border-radius: 20px; font-size: 0.8rem;">Paid</span>
                            </td>
                            <td style="padding: 15px;">
                                <button class="btn-premium" style="padding: 5px 12px; font-size: 0.8rem; background: var(--bg-card); border: 1px solid var(--border-glass);">Receipt</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}
