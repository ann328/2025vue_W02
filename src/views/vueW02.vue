<script setup>
import { onMounted, ref } from "vue";
import axios from 'axios'

const api = 'https://todolist-api.hexschool.io/';
const signUpmes = ref({
    email: "",
    password: "",
    nickname: ""
});
const uid = ref('');
const signInmes = ref({
    email: "",
    password: ""
})
const signIntoken = ref('');
const checkToken = ref('');
const userToken = ref('');
const user = ref({
    nickname: "",
    uid: ""
});
const tokenSignOut = ref('');

const signUp = async () => {
    try {
        const res = await axios.post(`${api}users/sign_up`, signUpmes.value);
        alert(`註冊成功`)
        uid.value = res.data.uid;
    } catch (error) {
        console.log(error.message);
        alert("註冊失敗，請檢查輸入的資料是否正確");
    }
}
const signIn = async () => {
    try {
        const res = await axios.post(`${api}users/sign_in`, signInmes.value);
        alert("登入成功");
        signIntoken.value = res.data.token;
        document.cookie = `customToken = ${res.data.token};path=/`;
        checkToken.value = res.data.token;
    } catch (error) {
        console.log(error.message);
        alert("登入失敗");
    }
}

// onMounted(async () => {
//     const token = document.cookie.replace(/(?:^|.*;\s*)customToken\s*=\s*([^;]*).*/i, "$1")
//     const res = await axios.get(`${api}users/checkout`, {
//         headers: {
//             Authorization: token
//         }
//     });
//     user.value = res.data;
// })
const checkOut = async () => {
    try {
        const res = await axios.get(`${api}users/checkout`, {
            headers: {
                Authorization: userToken.value
            }
        });
        user.value.nickname = res.data.nickname;
        user.value.uid = res.data.uid;
        alert(`驗證成功`)
    } catch (error) {
        alert(`驗證失敗 ${error.message}`)
    }
}

const signOut = async () => {
    try {
        const res = await axios.post(`${api}users/sign_out`, {}, {
            headers: {
                Authorization: tokenSignOut.value,
            },
        });
        console.log(res.data);
        alert(`登出成功`)
    } catch (error) {
        user.value = `登出失敗 ${error.message}`
    }
}
</script>

<template>
    <h3>Week2 作業</h3>
    <hr>
    <h2>註冊</h2>
    <input v-model="signUpmes.email" placeholder="Email" />
    <input v-model="signUpmes.password" placeholder="Password" type="password" />
    <input v-model="signUpmes.nickname" placeholder="Nickname" type="text" />
    <button @click="signUp">Sign Up</button>
    <p>{{ uid }}</br></p>

    <h2>登入</h2>
    <input v-model="signInmes.email" placeholder="Email" type="email" />
    <input v-model="signInmes.password" placeholder="Password" type="password" />
    <button @click="signIn">Sign In</button>
    <p>Token: {{ signIntoken }}</p>

    <h2>驗證</h2>
    <input v-model="userToken" placeholder="Token" />
    <button @click="checkOut">Check Out</button>
    <p v-if="user.nickname">{{ user }}</p>

    <h2>登出</h2>
    <input v-model="tokenSignOut" placeholder="Token" />
    <button @click="signOut">Sign Out</button>

</template>
<style scoped></style>