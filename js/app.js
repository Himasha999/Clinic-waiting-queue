const clinicQueue = new LinkedList();

const STORAGE_KEY = 'clinicQueueData';

const patientInput = document.getElementById('patientInput');
const addPatientBtn = document.getElementById('addPatientBtn');
const serveNextBtn = document.getElementById('serveNextBtn');
const queueDisplay = document.getElementById('queueDisplay');
const servedPatientDisplay = document.getElementById('servedPatientDisplay');
const nextPatientDisplay = document.getElementById('nextPatientDisplay');
const queueCountDisplay = document.getElementById('queueCount');

function saveQueueToStorage() {
    const patientsArray = clinicQueue.print();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patientsArray));
    console.log('Queue saved to local storage', patientsArray);
}

function loadQueueFromStorage() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    
    if (storedData === null) {
        console.log('No saved queue found in local storage');
        return;
    }
    
    try {
        const patientsArray = JSON.parse(storedData);
        
        patientsArray.forEach(patient => {
            clinicQueue.insert(patient);
        });
        
        console.log('Queue restored from local storage', patientsArray);
    } catch (error) {
        console.error('Error loading queue from storage:', error);
    }
}

function addPatient() {
    const patientName = patientInput.value.trim();
    
    if (patientName === '') {
        alert('Please enter a patient name or ID');
        patientInput.focus();
        return;
    }
    
    const patientId = Date.now();
    const patientData = {
        id: patientId,
        name: patientName
    };
    
    clinicQueue.insert(patientData);
    
    console.log(`Patient added: ${patientName} (ID: ${patientId})`);
    
    patientInput.value = '';
    patientInput.focus();
    
    saveQueueToStorage();
    
    updateQueueDisplay();
}

function serveNextPatient() {
    const servedPatient = clinicQueue.removeAtFront();
    
    if (servedPatient === null) {
        servedPatientDisplay.innerHTML = '<p style="color: #ff6b6b;">No patients to serve</p>';
        console.log('Queue is empty');
        return;
    }
    
    servedPatientDisplay.innerHTML = `
        <p style="color: #51cf66;">
            ✓ Now Serving: <strong>${servedPatient.name}</strong> (ID: ${servedPatient.id})
        </p>
    `;
    
    console.log(`Patient served: ${servedPatient.name}`);
    
    saveQueueToStorage();
    
    updateQueueDisplay();
}

function removePatientFromQueue(patientId) {
    const removedPatient = clinicQueue.removePatient(patientId);
    
    if (removedPatient === null) {
        alert('Patient not found in queue');
        return;
    }
    
    servedPatientDisplay.innerHTML = `
        <p style="color: #ff6b6b;">
            ✗ Patient Removed: <strong>${removedPatient.name}</strong> (ID: ${removedPatient.id})
        </p>
    `;
    
    console.log(`Patient removed: ${removedPatient.name}`);
    
    saveQueueToStorage();
    
    updateQueueDisplay();
}

function emergencyPatient(patientId) {
    const emergencyPatient = clinicQueue.moveToFront(patientId);
    
    if (emergencyPatient === null) {
        alert('Patient not found in queue');
        return;
    }
    
    servedPatientDisplay.innerHTML = `
        <p style="color: #ff6b6b;">
            🚨 EMERGENCY: <strong>${emergencyPatient.name}</strong> moved to front! (ID: ${emergencyPatient.id})
        </p>
    `;
    
    console.log(`EMERGENCY: Patient moved to front: ${emergencyPatient.name}`);
    
    saveQueueToStorage();
    
    updateQueueDisplay();
}

function updateQueueDisplay() {
    const patientsInQueue = clinicQueue.print();
    
    const queueSize = clinicQueue.getSize();
    queueCountDisplay.innerHTML = `<strong>Patients in Queue: ${queueSize}</strong>`;
    
    if (patientsInQueue.length > 0) {
        const nextPatient = patientsInQueue[0];
        nextPatientDisplay.innerHTML = `
            <p style="color: #0066cc; font-size: 1.1em;">
                👉 <strong>${nextPatient.name}</strong>, please be ready to go!
                <br>
                <span style="font-size: 0.85em; color: #868e96;">(ID: ${nextPatient.id})</span>
            </p>
        `;
    } else {
        nextPatientDisplay.innerHTML = '<p style="color: #868e96;">No patient in queue</p>';
    }
    
    if (patientsInQueue.length === 0) {
        queueDisplay.innerHTML = '<p style="color: #868e96;">Queue is empty</p>';
        return;
    }
    
    let queueHTML = '<ol>';
    
    patientsInQueue.forEach((patient, index) => {
        const position = index + 1;
        queueHTML += `<li>
            <div style="flex: 1;">
                <span class="patient-name">${patient.name}</span>
                <span class="patient-id">(ID: ${patient.id})</span>
            </div>
            <button class="emergency-btn" onclick="emergencyPatient(${patient.id})" title="Mark as emergency - move to front">
                🚨
            </button>
            <button class="remove-btn" onclick="removePatientFromQueue(${patient.id})" title="Remove patient">
                ✕
            </button>
        </li>`;
    });
    
    queueHTML += '</ol>';
    queueDisplay.innerHTML = queueHTML;
}

addPatientBtn.addEventListener('click', addPatient);
serveNextBtn.addEventListener('click', serveNextPatient);

patientInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addPatient();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    loadQueueFromStorage();
    
    updateQueueDisplay();
    console.log('Clinic Queue Management System initialized');
});
