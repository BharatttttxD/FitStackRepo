document.addEventListener('DOMContentLoaded', displayGallery);

async function addEntry() {
    const imageInput = document.getElementById('imageInput');
    const dateInput = document.getElementById('dateInput');
    const file = imageInput.files[0];
    const date = dateInput.value;

    if (!file || !date) return alert("Please select both a photo and a date!");

    const formData = new FormData();
    formData.append('image', file);
    formData.append('date', date);

    try {
        const response = await fetch('http://localhost:5002/api/gallery/upload', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            console.log("Uploaded successfully");
            imageInput.value = ''; // Clear input
            dateInput.value = '';  // Clear input
            displayGallery();      // Refresh the grid
        }
    } catch (error) {
        console.error("Error uploading:", error);
        alert("Server is not running. Start it with 'node server.js'");
    }
}

async function displayGallery() {
    const grid = document.getElementById('galleryGrid');
    
    try {
        // backend server se apne photos ko fetch karrhe hain
        const response = await fetch('http://localhost:5002/api/gallery');
        const galleryData = await response.json();

        if (galleryData.length === 0) {
            grid.innerHTML = '<p style="text-align:center; color:#666;">No progress photos yet. Start your journey!</p>';
            return;
        }

        // jo photos fetch kari hain unko Month-Year mein label karrhe
        const groups = galleryData.reduce((acc, item) => {
            const date = new Date(item.date);
            const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
            
            if (!acc[monthYear]) acc[monthYear] = [];
            acc[monthYear].push(item);
            return acc;
        }, {});

        // photos ko grid mein display karrhe user ke saamne 
        let finalHTML = '';
        for (const [month, photos] of Object.entries(groups)) {
            finalHTML += `
                <section class="month-section">
                    <h2 class="month-header">${month}</h2>
                    <div class="month-grid">
                        ${photos.map((item) => `
                            <div class="gallery-card">
                                <img src="${item.imageUrl}" alt="Progress Photo">
                                <p class="date-label">${new Date(item.date).getDate()} ${month.split(' ')[0]}</p>
                                <button class="delete-btn" onclick="deleteEntry('${item._id}')">Remove</button>
                            </div>
                        `).join('')}
                    </div>
                </section>
            `;
        }
        grid.innerHTML = finalHTML;

    } catch (error) {
        console.log("Server error:", error);
        grid.innerHTML = '<p style="color:red;">Connect to server to view gallery.</p>';
    }
}

async function deleteEntry(id) { // We tell the server the unique ID of the exact image we want to permanently delete
    try {
        console.log("Attempting to delete ID:", id);
        const response = await fetch(`http://localhost:5002/api/gallery/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            console.log("Deleted from server");
            displayGallery(); // Refresh the grid
        } else {
            console.error("Failed response from server", response.status);
            alert("Failed to delete from server.");
        }
    } catch (error) {
        console.error("Error connecting to server:", error);
    }
}