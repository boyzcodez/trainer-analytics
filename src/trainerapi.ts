export function getCustomers() {
    return fetch(import.meta.env.VITE_API_URL + "customers") 
        .then(response => {
            if (!response.ok) {
                throw new Error("Error when fetching customers");
            }

            return response.json();
        })
}

export function getTrainers() {
    return fetch(import.meta.env.VITE_API_URL + "trainings") 
        .then(response => {
            if (!response.ok) {
                throw new Error("Error when fetching trainers");
            }

            return response.json();
        })
}



// for creating a new costumer

export type NewCustomer = {
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    streetaddress: string;
    postcode: string;
    city: string;
}

export function addCustomer(customer: NewCustomer) {
    return fetch(import.meta.env.VITE_API_URL + "customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error when adding customer");
            }

            return response.json();
        })
}


// for creating a new training

export type NewTraining = {
    date: string;      // ISO-8601 date string, e.g. new Date().toISOString()
    activity: string;
    duration: number;  // minutes
    customer: string;  // customer's self href, e.g. ".../api/customers/1"
}

export function addTraining(training: NewTraining) {
    return fetch(import.meta.env.VITE_API_URL + "trainings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(training),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error when adding training");
            }

            return response.json();
        })
}
