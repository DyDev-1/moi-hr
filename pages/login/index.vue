<template>
  <a-card class="login-card">
    <a-row>
      <a-col :sm="{ span: 24 }" :lg="{ span: 12 }">
        <div class="login-image">
          <img src="@/assets/images/authentication/login.png" alt="Login Image" />
        </div>
      </a-col>
      <a-col :sm="{ span: 24 }" :lg="{ span: 12 }" class="login-form-container">
        <div class="login-form">
          <a-row>
            <a-col :sm="{ span: 24 }" :lg="{ span: 24 }" :style="{ display: 'flex', alignItems: 'center', fontSize: '26px' }">
              <img src="@/assets/images/favicon.svg" alt="Logo Image" class="logo-image" />
              <img src="@/assets/images/logo.svg" alt="Logo Image" class="title-logo" />
            </a-col>
          </a-row>
          <a-row class="title">
            <h1 :style="{ color: 'rgba(5, 32, 102, 1) !important', fontWeight: '800' }">
              ប្រព័ន្ធគ្រប់គ្រងបុគ្គលិកក្រសួងមហាផ្ទៃ
            </h1>
            <p>
              សូមវាយ​បញ្ចូល​ឈ្មោះ​
              និង​លេខ​សម្ងាត់​របស់​អ្នក​ដេីម្បី​ចូល​ដំណើរការ​ប្រព័ន្ធ​
            </p>
          </a-row>

          <a-form ref="formRef" :model="form" name="dynamic_rule" layout="vertical" :rules="rules">
            <a-row :gutter="24">
              <a-col :span="24">
                <a-form-item ref="nameusername" name="username">
                  <template #label> ឈ្មោះអង្គភាព </template>
                  <a-input v-model:value="form.username" placeholder="សូមបំពេញនៅទីនេះ" />
                </a-form-item>
              </a-col>
              <a-col :span="24">
                <a-form-item ref="password" name="password">
                  <template #label> លេខសម្ងាត់ </template>
                  <a-input v-model:value="form.password" placeholder="សូមបំពេញលេខសម្ងាត់" />
                </a-form-item>
              </a-col>

              <a-col :span="24">
                <a-form-item>
                  <a-checkbox v-model:checked="form.remember_me">ចងចាំ</a-checkbox>
                </a-form-item>
              </a-col>
              <a-col :span="24">
                <a-form-item>
                  <a-button type="primary" class="login-form-button" @click="login">
                    ចូលក្នុងប្រព័ន្ធ
                  </a-button>
                </a-form-item>
              </a-col>
            </a-row>
          </a-form>
        </div>
      </a-col>
    </a-row>
  </a-card>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";

const formRef = ref(null);
const form = ref({
  username: "",
  password: "",
  remember_me: false,
});
const router = useRouter();

// validation rules
const rules = reactive({
  username: [
    {
      required: true,
      message: "សូមមេត្តាបំពេញឈ្មោះ",
      trigger: "change",
    },
  ],
  password: [
    {
      required: true,
      message: "សូមមេត្តាបំពេញលេខសម្ងាត់",
      trigger: "change",
    },
  ]
});

// login function
const login = () => {
  formRef.value
    .validate()
    .then(async () => {
      router.push('/organization');
      // const { data, error } = await useFetch('/api/login', {
      //   method: 'POST',
      //   body: form.value,
      // });

      // if (!error) {
      //   router.push('/organization');
      // } else {
      //   console.log('Login error', error);
      // }
    })
    .catch((error) => {
      console.log("Validation error", error);
    });
};
</script>

<style scoped>
.login-card {
  max-width: 1440px;
  margin: auto;
}

.login-image img {
  width: 100%;
  height: auto;
}

.login-form-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-form {
  width: 100%;
  max-width: 409px;
  font-family: "Hanuman", sans-serif;
}

.title-logo {
  width: 48%;
  height: auto;
}

.login-form-button {
  width: 100%;
}

.title {
  display: flex;
  flex-direction: column;
}

.title h1 {
  color: var(--primary-color);
  font-size: 22px;
  font-weight: 700;
  margin: 0;
}

.title p {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.5;
}

div.ant-space {
  color: var(--primary-color);
}

.form-item {
  padding-top: 10px;
  line-height: 2.5;
}
</style>
