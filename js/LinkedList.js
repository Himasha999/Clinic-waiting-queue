
class LinkedList 
{
    constructor() 
    {
        this.head = null;
    }

    //addPatient
    insert(data) 
    {
        const newNode = new Node(data);
        
        if (this.head === null)
        {
            this.head = newNode;
            return;
        }
        
        let currentNode = this.head;
        while (currentNode.next !== null) 
        {
            currentNode = currentNode.next;
        }
        
        currentNode.next = newNode;
    }

    //serveNextPatient
    removeAtFront() 
    {
        if (this.head === null) 
        {
            return null;
        }
        
        const removedData = this.head.data;
        this.head = this.head.next;
        return removedData;
    }

    //saveQueueToStorage
    print() 
    {
        const patients = [];
        let currentNode = this.head;
        
        while (currentNode !== null) 
        {
            patients.push(currentNode.data);
            currentNode = currentNode.next;
        }
        
        return patients;
    }

    isEmpty() 
    {
        return this.head === null;
    }

    //updateQueueDisplay
    getSize() 
    {
        let count = 0;
        let currentNode = this.head;
        
        while (currentNode !== null) 
        {
            count++;
            currentNode = currentNode.next;
        }
        
        return count;
    }

    //removePatientFromQueue
    removePatient(patientId) 
    {
        if (this.head === null) 
        {
            return null;
        }
        
        if (this.head.data.id === patientId) 
        {
            const removedData = this.head.data;
            this.head = this.head.next;
            return removedData;
        }
        
        let currentNode = this.head;
        while (currentNode.next !== null) 
        {
            if (currentNode.next.data.id === patientId) 
            {
                const removedData = currentNode.next.data;
                currentNode.next = currentNode.next.next;
                return removedData;
            }
            currentNode = currentNode.next;
        }
        
        return null;
    }

    //emergencyPatient
    moveToFront(patientId) 
    {
        if (this.head === null) 
        {
            return null;
        }
        
        if (this.head.data.id === patientId) 
        {
            return this.head.data;
        }
        
        let currentNode = this.head;
        let foundPatient = null;
        
        while (currentNode.next !== null) 
        {
            if (currentNode.next.data.id === patientId) 
            {
                foundPatient = currentNode.next.data;
                currentNode.next = currentNode.next.next;
                break;
            }
            currentNode = currentNode.next;
        }
        
        if (foundPatient !== null) 
        {
            const newNode = new Node(foundPatient);
            newNode.next = this.head;
            this.head = newNode;
            return foundPatient;
        }
        
        return null;
    }
}
