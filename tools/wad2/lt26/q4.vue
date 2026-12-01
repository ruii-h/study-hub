<script setup>
import { computed, onMounted, ref } from 'vue';
import axios from 'axios';
import './q4_readonly.css';

// Name: <your name>
// Email: <your email>

const API_URL = 'http://127.0.0.1:8000/api';

const rooms = ref([]);
const equipment = ref([]);
const selectedRoom = ref('');
const newItemName = ref('');
const errorMessage = ref('');
const pendingRemoval = ref(null);

function clearMessages() {
    errorMessage.value = '';
    pendingRemoval.value = null;
}

// Q4a) GET once on load
async function loadData() {
    try {
        const response = await axios.get(API_URL);
        rooms.value = response.data.rooms;
        equipment.value = response.data.equipment;
        selectedRoom.value = rooms.value[0] ?? '';   // first room shown by default
    } catch (error) {
        console.error(error.message);
    }
}

// Q4b)
function selectRoom(room) {
    clearMessages();
    selectedRoom.value = room;
}

// Q4c) only the selected room's items
const displayedEquipment = computed(() =>
    equipment.value.filter(item => item.room === selectedRoom.value)
);

// Q4d) clicking the active status again goes back to Pending
async function updateStatus(item, clickedStatus) {
    clearMessages();
    const newStatus = item.status === clickedStatus ? 'Pending' : clickedStatus;
    try {
        const response = await axios.put(`${API_URL}/${item.id}`, { status: newStatus });
        item.status = response.data.item.status;     // use the server's answer
    } catch (error) {
        console.error(error.message);
    }
}

// Q4e) the server does NOT reject duplicates, so check first
async function addItem() {
    clearMessages();
    const name = newItemName.value.trim();
    if (name === '') return;

    const duplicate = equipment.value.some(item =>
        item.room === selectedRoom.value &&
        item.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) {
        errorMessage.value = 'Duplicate item already exists in room. Addition is unsuccessful.';
        return;
    }

    try {
        const response = await axios.post(API_URL, { name, room: selectedRoom.value });
        equipment.value.push(response.data.item);    // status "Pending" from the server
        newItemName.value = '';
    } catch (error) {
        console.error(error.message);
    }
}

// Q4f) click Remove: ask to confirm; click the same Remove again: cancel
function toggleRemoval(item) {
    errorMessage.value = '';
    pendingRemoval.value = pendingRemoval.value?.id === item.id ? null : item;
}

// Q4f) Confirm: DELETE, then drop it from the list
async function confirmRemoval() {
    const item = pendingRemoval.value;
    if (!item) return;
    try {
        await axios.delete(`${API_URL}/${item.id}`);
        equipment.value = equipment.value.filter(i => i.id !== item.id);
        pendingRemoval.value = null;
    } catch (error) {
        console.error(error.message);
    }
}

// Do not remove the following line
onMounted(loadData);
</script>

<template>
    <div class="q4-page">
        <header class="topbar">
            <div class="brand">FairHub</div>
            <div class="view-title">Equipment Manager View</div>
        </header>

        <main class="manager-layout">
            <section>
                <h2 class="room-heading">Room</h2>

                <div class="room-list" v-for="room in rooms" :key="room">
                    <!-- Q4b) -->
                    <button class="room-btn" :class="{ selected: selectedRoom === room }"
                        @click="selectRoom(room)">
                        {{ room }}
                    </button>
                </div>
            </section>

            <section>
                <h2 class="equipment-heading">Equipment</h2>

                <div class="add-row">
                    <label for="equipmentInput">Name of equipment</label>
                    <input id="equipmentInput" class="equipment-input" type="text" v-model="newItemName">
                    <button class="add-btn" @click="addItem">Add</button>
                </div>

                <table class="equipment-table">
                    <thead>
                        <tr><th>Name</th><th>Room</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in displayedEquipment" :key="item.id">
                            <!-- Q4c) -->
                            <td>{{ item.name }}</td>
                            <td>{{ item.room }}</td>
                            <td>{{ item.status }}</td>
                            <td>
                                <div class="actions">
                                    <!-- Do NOT modify the following buttons code -->
                                    <button class="action-btn" :class="{ 'active-status': item.status === 'Done' }"
                                        @click="updateStatus(item, 'Done')">Done</button>
                                    <button class="action-btn" :class="{ 'active-status': item.status === 'Damaged' }"
                                        @click="updateStatus(item, 'Damaged')">Damaged</button>
                                    <button class="action-btn remove-btn"
                                        :class="{ 'pending-remove': pendingRemoval?.id === item.id }"
                                        :disabled="item.status !== 'Pending'"
                                        @click="toggleRemoval(item)">Remove</button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div class="message-area">
                    <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

                    <div v-else-if="pendingRemoval" class="confirmation">
                        <strong>Confirm removal of:</strong>
                        <div class="confirm-line">
                            <!-- Q4f) -->
                            {{ pendingRemoval.name }} from {{ pendingRemoval.room }} Room?
                            <button class="confirm-btn" @click="confirmRemoval">Confirm</button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    </div>
</template>
