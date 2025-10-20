<template>
	<div>
		<h1>{{ hello }}</h1>
		<p>{{ counter.value }}</p>
		<button v-on:click="increment">Increment</button>
		<button @click="decrement">Decrement</button>
		<div>
			<p>API Version: {{ apiVersion }}</p>
			<p>
				WebSocket Status: {{ socket.connected ? "Connected" : "Disconnected" }}
			</p>
			<p>Message
				<input type="text" v-model="messageToSend">
					<button @click="sendMessage">Send</button>
				</input>
			</p>
			<p>Received: {{ receivedMessage }}</p>
		</div>
	</div>
</template>
<script setup>
import { ref, reactive, onMounted, inject } from "vue";

const socket = inject("socket");

const hello = ref("Hello World");
const counter = reactive({ value: 0 });
const apiVersion = ref("");
const messageToSend = ref("Hello From VueJS");
const receivedMessage = ref("");

hello.value = "DAD 2025/26";

const increment = () => {
	counter.value++;
};

const decrement = () => {
	counter.value--;
};

const sendMessage = () =>{
	socket.emit("echo", messageToSend.value);
}

socket.on("echo", (msg)=>{
	receivedMessage.value = msg;
});

onMounted(async () => {
	const url = "http://127.0.0.1:8000/api/metadata";
	try {
		const response = await fetch(url, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
			},
		});
		const result = await response.json();
		apiVersion.value = result.version;
	} catch (error) {
		console.error(error.message);
	}
	/*outra forma de fazer a chamada
	const response = await fetch('http://localhost:8000/api/metadata', {
		method: 'GET',
		headers: {
		*'Accept': 'application/json'
		}
		);
		apiVersion.value = (await response.json()).version;*/
});
</script>
