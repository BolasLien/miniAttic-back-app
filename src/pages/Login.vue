<template>
  <q-page id="login" class="flex flex-center">
    <div class="q-pa-md">
          <q-form
      @submit="onSubmit"
      @reset="onReset"
      class="q-gutter-md"
    >
      <q-input class="input" clearable v-model="account" filled label="輸入帳號"/>
      <div></div>
      <q-input class="input" clearable v-model="password" filled :type="isPwd ? 'password' : 'text'" label="輸入密碼">
        <template v-slot:append>
          <q-icon
            :name="isPwd ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd = !isPwd"
          />
        </template>
      </q-input>
      <q-btn color="blue" label="登入" type="submit"></q-btn>
      <q-btn label="重設" type="reset"></q-btn>
      <q-btn label="註冊" to="reg"></q-btn>
          </q-form>
      <p class="text-caption text-grey-7 q-mt-md">示範店長帳號：admin@miniattic.test／密碼 admin1234（資料每天凌晨 3 點清回預設）</p>
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'Login',
  data () {
    return {
      account: '',
      password: '',
      isPwd: true
    }
  },
  computed: {
    token () {
      return this.$store.getters.token
    }
  },
  methods: {
    onSubmit () {
      this.$axios.post(
        process.env.API + '/login',
        { account: this.account, password: this.password }
      )
        .then(response => {
          const data = response.data
          if (data.success) {
            // 如果回來的資料 success 是 true
            // alert('登入成功')
            this.$q.dialog({
              title: 'alert',
              message: '登入成功',
              noRouteDismiss: true // Quasar 2 換頁會自動關掉對話框；這裡登入後馬上換頁，保持 Quasar 1 的行為
            })
            // 呼叫 vuex 的登入
            this.$store.commit('login', data)

            // 跳到登入後的相簿頁
            this.$router.push('/')
          } else {
            // 不是就顯示回來的 message
            alert(data.message)
          }
        })
        .catch(error => {
          // 如果回來的狀態不是 200，顯示回來的 message
          alert(error.response.data.message)
        })
    },
    onReset () {
      this.account = ''
      this.password = ''
    }
  }
}
</script>
