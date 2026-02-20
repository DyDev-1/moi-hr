<template>
  <div>
    <span class="contentheader">
      <h1>បង្កើតអង្គភាព</h1>
      <div class="steps-action">
        <a-button @click="cancelAction" class="cancel_btn">បោះបង់</a-button>
        <a-button v-if="current > 0" @click="prev" class="back_btn">ថយក្រោយ</a-button>
        <a-button v-if="current < steps.length - 1" @click="next" class="next_btn">បន្ទាប់</a-button>
        <a-button class="success_btn" v-if="current === steps.length - 1" type="primary"
          @click="finishAllOrganization">រួចរាល់</a-button>
      </div>
    </span>
    <a-steps :current="current" :items="steps" class="custom-steps" />
    <a-divider />
    <template v-if="current === 0">
      <a-card :style="{ width: '100%', borderRadius: '6px', padding: '30px 10px ' }">
        <a-form-item>
          <a-flex justify="space-between" :style="{flexDirection: store.screenResponsive ? 'column' : 'row'}" align="center" >
            <div class="upload-container">
              <div class="custom-avatar" :class="{ empty: !imageUrl }">
                <img v-if="imageUrl" :src="imageUrl" alt="Avatar" />
                <div v-else style="text-align: center">
                  <smile-outlined style="font-size: 20px" />
                  <p>Data Not Found</p>
                </div>
                <a-button v-if="imageUrl" shape="circle" :icon="h(CloseOutlined)" @click="deleteImage"
                  class="delete-icon" size="small" />
              </div>
              <a-upload v-model:file-list="form.info_persional.img_profile" action="#" :showUploadList="false"
                @change="handleFileChange" :beforeUpload="beforeUpload" accept="image/png, image/jpeg, image/jpg">
                <a-button :style="{ backgroundColor: '#052066', color: '#fff' }">
                  {{ imageUrl ? "ភ្ជាប់រូបថតថ្មី" : "ភ្ជាប់រូបថត" }}
                </a-button>
                <p :style="{fontSize: store.screenResponsive ? '13px' : ''}">អនុញ្ញាត្តិរូបថតជាប្រភេទ JPG, JPEG ឬ PNG ប៉ុណ្ណោះ</p>
              </a-upload>
            </div>
            <div>
              <a-input v-model:value="form.info_persional.identity_card" placeholder="អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ"
                :style="{
          height: '48px',
          width: store.screenResponsive ? '75vw' : '320px',
          marginBottom: '4px',
          marginTop: store.screenResponsive ? '10px' : ''
        }">
                <template #prefix>
                  <IconsCard />
                </template>
              </a-input>
              <p class="card_sub_title" :style="{ marginTop: '10px' }">
                សូមបញ្ជូលលេខអត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ
              </p>
            </div>
          </a-flex>
        </a-form-item>
        <!-- first_box_form -->
        <div>
          <a-form ref="FormRefStep1" :model="form.info_persional" layout="vertical" class="box-form">
            <div class="box-form">
              <h1 class="card_title">
                ព័ត៌មានផ្ទាល់ខ្លួន <span :style="{ color: 'red' }">*</span>
              </h1>
              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="full_name" name="full_name" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបំពេញនាមត្រកូល និងនាមខ្លួន!',
          },
        ]">
                    <template #label> នាមត្រកូល និងនាមខ្លួន </template>
                    <a-input v-model:value="form.info_persional.full_name" placeholder="នាមត្រកូល និងនាមខ្លួន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="eng_name" name="eng_name" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបំពេញឈ្មោះជាអក្សរឡាតាំង!',
          },
        ]">
                    <template #label> ឈ្មោះជាអក្សរឡាតាំង </template>
                    <a-input v-model:value="form.info_persional.eng_name" placeholder="ឈ្មោះជាអក្សរឡាតាំង" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item name="sex" :style="{ float: 'left' }"
                    :rules="[{ required: true, message: 'សូមមេត្តាបំពេញភេទ!' }]">
                    <template #label> ភេទ </template>
                    <a-radio-group v-model:value="form.info_persional.sex">
                      <a-radio :value="1">ស្រី</a-radio>
                      <a-radio :value="2">ប្រុស</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="ethnicity" name="ethnicity" :rules="[
          { required: true, message: 'សូមមេត្តាបំពេញជនជាតិ!' },
        ]">
                    <template #label> ជនជាតិ </template>
                    <a-input v-model:value="form.info_persional.ethnicity" placeholder="ជនជាតិ" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="national" name="national" :rules="[
          { required: true, message: 'សូមមេត្តាបំពេញសញ្ជាតិ!' },
        ]">
                    <template #label> សញ្ជាតិ </template>
                    <a-input v-model:value="form.info_persional.national" placeholder="សញ្ជាតិ" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="dob" name="dob" :rules="[
          {
            type: 'date',
            required: true,
            message: 'សូមមេត្តាបំពេញ ថ្ងៃ ខែ ឆ្នាំកំណើត!',
          },
        ]">
                    <template #label> ថ្ងៃ ខែ ឆ្នាំកំណើត </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="form.info_persional.dob"
                      :format="dateFormat" placeholder="ថ្ងៃ ខែ ឆ្នាំកំណើត" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="id_num_civil_serv" name="id_num_civil_serv" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបំពេញ លេខសំគាល់ចំនួនមន្រ្តីរាជការ!',
          },
        ]">
                    <template #label> លេខសំគាល់ចំនួនមន្រ្តីរាជការ </template>
                    <a-input v-model:value="form.info_persional.id_num_civil_serv"
                      placeholder="លេខសំគាល់ចំនួនមន្រ្តីរាជការ" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="id_card_civil_serv" name="id_card_civil_serv" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបំពេញ អត្តសញ្ញាណប័ណ្ណមន្រ្តីរាជការ!',
          },
        ]">
                    <template #label> អត្តសញ្ញាណប័ណ្ណមន្រ្តីរាជការ </template>
                    <a-input v-model:value="form.info_persional.id_card_civil_serv"
                      placeholder="អត្តសញ្ញាណប័ណ្ណមន្រ្តីរាជការ" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="num_phone" name="num_phone" :rules="[
          { required: true, message: 'សូមមេត្តាបំពេញ លេខទូរសព្ទ!' },
        ]">
                    <template #label> លេខទូរសព្ទ </template>
                    <a-input v-model:value="form.info_persional.num_phone" placeholder="លេខទូរសព្ទ"
                      addon-before="+855" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <!-- second_box_form -->
            <div class="box-form" :style="{ marginTop: '25px' }">
              <h1 class="card_title">
                ទីកន្លែងកំណើត <span :style="{ color: 'red' }">*</span>
              </h1>
              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item ref="city_province" name="city_province" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស រាជធានី ឬ ខេត្ត!',
          },
        ]">
                    <template #label> រាជធានី ឬ ខេត្ត </template>
                    <a-select v-model:value="form.info_persional.city_province" show-search
                      placeholder="រាជធានី ឬ ខេត្ត" :options="options_city_province" :filter-option="filterOption"
                      @change="handleChangeProvince"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item ref="district" name="district" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស ខណ្ឌ ឬ ស្រុក!',
          },
        ]">
                    <template #label> ខណ្ឌ ឬ ស្រុក </template>
                    <a-select v-model:value="form.info_persional.district" show-search placeholder="ខណ្ឌ ឬ ស្រុក"
                      :options="options_districts" :filter-option="filterOption"
                      @change="handleChangeDistrict"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item ref="commune" name="commune" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស សង្កាត់ ឬ​ ឃុំ!',
          },
        ]">
                    <template #label> សង្កាត់ ឬ​ ឃុំ </template>
                    <a-select v-model:value="form.info_persional.commune" show-search placeholder="សង្កាត់ ឬ​ ឃុំ"
                      :options="options_commune" :filter-option="filterOption" @change="handleChangeCommune"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item ref="village" name="village" :rules="[
          { required: true, message: 'សូមមេត្តាជ្រើសរើស ភូមិ!' },
        ]">
                    <template #label> ភូមិ </template>
                    <a-select v-model:value="form.info_persional.village" show-search placeholder="ភូមិ"
                      :options="options_villages" :filter-option="filterOption"
                      @change="handleChangeVillage"></a-select>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <!-- third_box_form -->
            <div class="box-form" :style="{ marginTop: '25px' }">
              <h1 class="card_title">អាស័យដ្ឋានអចិន្រ្តៃយ៍បច្ចុប្បន្ន</h1>
              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="cur_permanent_city_province" name="cur_permanent_city_province">
                    <template #label> រាជធានី ឬ ខេត្ត </template>
                    <a-select v-model:value="form.info_persional.cur_permanent_city_province
          " show-search placeholder="រាជធានី ឬ ខេត្ត" :options="options_city_province" :filter-option="filterOption"
                      @change="handleChangeCurrentPermanentCityPro"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="cur_permanent_district" name="cur_permanent_district">
                    <template #label> ខណ្ឌ ឬ ស្រុក </template>
                    <a-select v-model:value="form.info_persional.cur_permanent_district" show-search
                      placeholder="ខណ្ឌ ឬ ស្រុក" :options="options_districts" :filter-option="filterOption"
                      @change="handleChangeCurrentPermanentDistrict"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="cur_permanent_commune" name="cur_permanent_commune">
                    <template #label> សង្កាត់ ឬ​ ឃុំ </template>
                    <a-select v-model:value="form.info_persional.cur_permanent_commune" show-search
                      placeholder="សង្កាត់ ឬ​ ឃុំ" :options="options_commune" :filter-option="filterOption"
                      @change="handleChangeCurrentPermanentCommune"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="cur_permanent_village" name="cur_permanent_village">
                    <template #label> ភូមិ </template>
                    <a-select v-model:value="form.info_persional.cur_permanent_village" show-search placeholder="ភូមិ"
                      :options="options_villages" :filter-option="filterOption"
                      @change="handleChangeCurrentPermanentVillage"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="street_num" name="street_num">
                    <template #label> ផ្លូវលេខ </template>
                    <a-input v-model:value="form.info_persional.street_num" placeholder="ផ្លូវលេខ" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item ref="house_num" name="house_num">
                    <template #label> ផ្ទះលេខ </template>
                    <a-input v-model:value="form.info_persional.house_num" placeholder="ផ្ទះលេខ " />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>
          </a-form>
        </div>
      </a-card>
    </template>

    <!-- Step 2 -->
    <template v-if="current === 1">
      <a-card :style="{ width: '100%', borderRadius: '6px', padding: '30px 10px ' }">
        <span class="card_title">កម្រិតអប់រំទូទៅ ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ និងការអប់រំបន្ត
          <span :style="{ color: 'red' }">*</span></span>
        <!-- start general education -->
        <a-form ref="FormRefStep2" :model="form.info_education" layout="vertical">
          <div class="box-form">
            <h1 class="card_title">
              កម្រិតវប្បធម៌ទូទៅចុងក្រោយ <span :style="{ color: 'red' }">*</span>
            </h1>
            <div v-for="(education, index) in form.info_education.general_edu" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeEducationForm(1, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['general_edu', index, 'level_education']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញវគ្គ ឬកម្រិតសិក្សា!',
          },
        ]">
                    <template #label> វគ្គ ឬកម្រិតសិក្សា </template>
                    <a-input v-model:value="education.level_education" placeholder="នាមត្រកូល និងនាមខ្លួន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['general_edu', index, 'country']"
                    :rules="[{ required: true, message: 'សូមបំពេញ ប្រទេស!' }]">
                    <template #label> ប្រទេស </template>
                    <a-input v-model:value="education.country" placeholder="ប្រទេស" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['general_edu', index, 'train_institution']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល!',
          },
        ]">
                    <template #label> គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល </template>
                    <a-input v-model:value="education.train_institution" placeholder="គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល" />
                  </a-form-item>
                </a-col>
                <a-col :span="16">
                  <a-form-item :name="['general_edu', index, 'degree_obtained']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ សញ្ញាបត្រដែលទទួលបាន!',
          },
        ]">
                    <template #label> សញ្ញាបត្រដែលទទួលបាន </template>
                    <a-input v-model:value="education.degree_obtained" placeholder="សញ្ញាបត្រដែលទទួលបាន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['general_edu', index, 'date_education']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ ជ្រើសរើស កាលបរិច្ឆេទ!',
          },
        ]">
                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-range-picker :style="{ width: '100%' }" v-model:value="education.date_education"
                      :format="dateFormat" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addEducationForm(1)">
                <template #icon>
                  <PlusOutlined />
                </template>

                <span v-if="form.info_education.general_edu.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>
          <!-- end general education -->

          <!-- start vocational_training education -->
          <div class="box-form">
            <h1 class="card_title">
              កម្រិតបណ្តុះបណ្តាលមុខវិជ្ជាជីវៈមូលដ្ឋាន និងក្រោយមូលដ្ឋាន
              <span :style="{ color: 'red' }">*</span>
            </h1>
            <div v-for="(education, index) in form.info_education
          .vocational_training" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeEducationForm(2, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['vocational_training', index, 'level_education']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញវគ្គ ឬកម្រិតសិក្សា!',
          },
        ]">
                    <template #label> វគ្គ ឬកម្រិតសិក្សា </template>
                    <a-input v-model:value="education.level_education" placeholder="នាមត្រកូល និងនាមខ្លួន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['vocational_training', index, 'country']"
                    :rules="[{ required: true, message: 'សូមបំពេញ ប្រទេស!' }]">
                    <template #label> ប្រទេស </template>
                    <a-input v-model:value="education.country" placeholder="ប្រទេស" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['vocational_training', index, 'train_institution']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញវគ្គ គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល!',
          },
        ]">
                    <template #label> គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល </template>
                    <a-input v-model:value="education.train_institution" placeholder="គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល" />
                  </a-form-item>
                </a-col>
                <a-col :span="16">
                  <a-form-item :name="['vocational_training', index, 'degree_obtained']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ សញ្ញាបត្រដែលទទួលបាន!',
          },
        ]">
                    <template #label> សញ្ញាបត្រដែលទទួលបាន </template>
                    <a-input v-model:value="education.degree_obtained" placeholder="សញ្ញាបត្រដែលទទួលបាន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['vocational_training', index, 'date_education']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-range-picker :style="{ width: '100%' }" v-model:value="education.date_education"
                      :format="dateFormat" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addEducationForm(2)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.info_education.vocational_training.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>

          <!-- end vocational_training education -->

          <!-- start lang_roficiency education -->
          <div class="box-form">
            <h1 class="card_title">
              ចំណេះដឹងភាសារបរទេស <span :style="{ color: 'red' }">*</span>
            </h1>
            <div v-for="(education, index) in form.info_education.lang_roficiency" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeEducationForm(3, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['lang_roficiency', index, 'level_education']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញវគ្គ ឬកម្រិតសិក្សា!',
          },
        ]">
                    <template #label> វគ្គ ឬកម្រិតសិក្សា </template>
                    <a-input v-model:value="education.level_education" placeholder="វគ្គ ឬកម្រិតសិក្សា" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['lang_roficiency', index, 'country']"
                    :rules="[{ required: true, message: 'សូមបំពេញប្រទេស!' }]">
                    <template #label> ប្រទេស </template>
                    <a-input v-model:value="education.country" placeholder="ប្រទេស" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['lang_roficiency', index, 'train_institution']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល!',
          },
        ]">
                    <template #label> គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល </template>
                    <a-input v-model:value="education.train_institution" placeholder="គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល" />
                  </a-form-item>
                </a-col>
                <a-col :span="16">
                  <a-form-item :name="['lang_roficiency', index, 'degree_obtained']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ សញ្ញាបត្រដែលទទួលបាន!',
          },
        ]">
                    <template #label> សញ្ញាបត្រដែលទទួលបាន </template>
                    <a-input v-model:value="education.degree_obtained" placeholder="សញ្ញាបត្រដែលទទួលបាន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['lang_roficiency', index, 'date_education']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-range-picker :style="{ width: '100%' }" v-model:value="education.date_education"
                      :format="dateFormat" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addEducationForm(3)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.info_education.lang_roficiency.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>
          <!-- end lang_roficiency education -->

          <!-- start essential_courses education -->
          <div class="box-form">
            <h1 class="card_title">
              បំពេញវគ្គសិក្សាដែលថ្មីៗ សំខាន់ៗ និងចាំបាច់
              <span :style="{ color: 'red' }">*</span>
            </h1>
            <div v-for="(education, index) in form.info_education
          .essential_courses" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeEducationForm(4, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['essential_courses', index, 'level_education']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញវគ្គ ឬកម្រិតសិក្សា!',
          },
        ]">
                    <template #label> វគ្គ ឬកម្រិតសិក្សា </template>
                    <a-input v-model:value="education.level_education" placeholder="សូមបំពេញវគ្គ ឬកម្រិតសិក្សា" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['essential_courses', index, 'country']"
                    :rules="[{ required: true, message: 'សូមបំពេញ ប្រទេស!' }]">
                    <template #label> ប្រទេស </template>
                    <a-input v-model:value="education.country" placeholder="ប្រទេស" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['essential_courses', index, 'train_institution']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល!',
          },
        ]">
                    <template #label> គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល </template>
                    <a-input v-model:value="education.train_institution" placeholder="គ្រឹះស្ថានសិក្សាបណ្តុះបណ្តាល" />
                  </a-form-item>
                </a-col>
                <a-col :span="16">
                  <a-form-item :name="['essential_courses', index, 'degree_obtained']" :rules="[
          {
            required: true,
            message: 'សូមបំពេញ សញ្ញាបត្រដែលទទួលបាន!',
          },
        ]">
                    <template #label> សញ្ញាបត្រដែលទទួលបាន </template>
                    <a-input v-model:value="education.degree_obtained" placeholder="សញ្ញាបត្រដែលទទួលបាន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['essential_courses', index, 'date_education']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-range-picker :style="{ width: '100%' }" v-model:value="education.date_education"
                      :format="dateFormat" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addEducationForm(4)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.info_education.lang_roficiency.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>
          <!-- end essential_courses education -->
        </a-form>
      </a-card>
    </template>
    <!-- end_form_step 2 -->

    <!-- Step 3 -->
    <template v-if="current === 2">
      <a-form ref="FormRefStep3" :model="form.exp_history_work" layout="vertical">
        <a-card :style="{ width: '100%', borderRadius: '6px', padding: '30px 10px ' }">
          <span class="card_title">ប្រវត្តិការងារ<span :style="{ color: 'red' }">*</span></span>
          <!-- start history_work -->

          <div class="box-form">
            <a-row :gutter="24">
              <a-col :lg="8" :md="8" :sm="24">
                <a-form-item name="date_into_state">
                  <template #label>
                    ថ្ងៃចូលបំរើការងារក្នុងក្របខ័ណ្ឌរដ្ឋ
                  </template>
                  <a-date-picker :style="{ width: '100%' }" v-model:value="form.exp_history_work.work_history.date_into_state
          " :format="dateFormat" />
                </a-form-item>
              </a-col>
              <a-col :lg="8" :md="8" :sm="24">
                <a-form-item name="date_curr_appointment">
                  <template #label> ថ្ងៃចូលកាន់មុខតំណែងបច្ចុប្បន្ន្ឋ </template>
                  <a-date-picker :style="{ width: '100%' }" v-model:value="form.exp_history_work.work_history.date_curr_appointment
          " :format="dateFormat" />
                </a-form-item>
              </a-col>
              <a-col :lg="8" :md="8" :sm="24" :xs="24">
                <a-form-item name="work_history_curr_position">
                  <template #label> មុខតំណែងបច្ចុប្បន្ន </template>
                  <a-select v-model:value="form.exp_history_work.work_history.curr_position
          " show-search placeholder="មុខតំណែងបច្ចុប្បន្ន" :options="options_curr_positions"
                    :filter-option="filterOption"></a-select>
                </a-form-item>
              </a-col>
              <a-col :lg="8" :md="8" :sm="24" :xs="24">
                <a-form-item name="organization">
                  <template #label> អង្គភាព </template>
                  <a-select v-model:value="form.exp_history_work.organization" show-search placeholder="អង្គភាព"
                    :options="options_organizations" :filter-option="filterOption"></a-select>
                </a-form-item>
              </a-col>
              <a-col :lg="8" :md="8" :sm="24" :xs="24">
                <a-form-item name="curr_position">
                  <template #label> ប្រភេទក្របខណ្ឌ </template>
                  <a-select v-model:value="form.exp_history_work.type_framework" show-search
                    placeholder="ប្រភេទក្របខណ្ឌ" :options="options_type_framework"
                    :filter-option="filterOption"></a-select>
                </a-form-item>
              </a-col>
            </a-row>
          </div>

          <!-- end history_work  -->

          <!-- start work_experience_ministry -->
          <div class="box-form">
            <h1 class="card_title">
              បទពិសោធន៍ការងារជាមួយក្រសួងមហាផ្ទៃ
              <!-- <span :style="{ color: 'red' }">*</span> -->
            </h1>
            <div v-for="(item, index) in form.exp_history_work.exp_work_ministry" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeWorkExperienceForm(1, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['exp_work_ministry', index, 'date']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <!-- :rules="[{ required: true, message: 'start_date is required' }]" -->

                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="item.date" :format="dateFormat" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['exp_work_ministry', index, 'position']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស មុខតំណែង!' },
        ]">
                    <template #label> មុខតំណែង </template>
                    <a-input v-model:value="item.position" placeholder="មុខតំណែង" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['exp_work_ministry', index, 'organization']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស អង្គភាព!' },
        ]">
                    <template #label> អង្គភាព </template>
                    <a-tree-select v-model:value="item.organization" show-search style="width: 100%"
                      :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }" placeholder="អង្គភាព" allow-clear
                      tree-default-expand-all :tree-data="treeData" :field-names="{
                      children: 'children',
                      label: 'name',
                      value: 'value',
                    }" tree-node-filter-prop="name"></a-tree-select>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addWorkExperienceForm(1)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.exp_history_work.exp_work_ministry.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>
          <!-- end work_experience_ministry -->

          <!-- start work_experience_any -->
          <div class="box-form">
            <h1 class="card_title">
              និងបទពិសោធន៍ការងារជាមួយវិស័យរដ្ឋផ្សេងៗ
              <!-- <span :style="{ color: 'red' }">*</span> -->
            </h1>
            <div v-for="(item, index) in form.exp_history_work
          .any_exp_history_work" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeWorkExperienceForm(2, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['any_exp_history_work', index, 'date']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <!-- :rules="[{ required: true, message: 'start_date is required' }]" -->

                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="item.start_date" :format="dateFormat" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['any_exp_history_work', index, 'position']" :rules="[
          { required: true, message: 'សូមបញ្ចូល មុខតំណែង!' },
        ]">
                    <template #label> មុខតំណែង </template>
                    <a-input v-model:value="item.position" placeholder="មុខតំណែង" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['any_exp_history_work', index, 'organization']"
                    :rules="[{ required: true, message: 'សូមបញ្ចូល អង្គភាព!' }]">
                    <template #label> អង្គភាព </template>
                    <a-input v-model:value="item.organization" placeholder="អង្គភាព" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addWorkExperienceForm(2)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.exp_history_work.any_exp_history_work.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>
          <!-- end work_experience_any -->

          <!-- start work_privatesector -->
          <div class="box-form">
            <h1 class="card_title">
              និងបទពិសោធន៍ការងារជាមួយវិស័យឯកជន ឬអង្គការក្រៅរដ្ឋាភិបាលនានា
              <!-- <span :style="{ color: 'red' }">*</span> -->
            </h1>
            <div v-for="(item, index) in form.exp_history_work.work_privatesector" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeWorkExperienceForm(3, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['work_privatesector', index, 'date']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <!-- :rules="[{ required: true, message: 'start_date is required' }]" -->

                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="item.start_date" :format="dateFormat" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['work_privatesector', index, 'position']" :rules="[
          { required: true, message: 'សូមបញ្ចូល មុខតំណែង!' },
        ]">
                    <template #label> មុខតំណែង </template>
                    <a-input v-model:value="item.position" placeholder="មុខតំណែង" />
                  </a-form-item>
                </a-col>
                <a-col :lg="8" :md="8" :sm="24" :xs="24">
                  <a-form-item :name="['work_privatesector', index, 'organization']"
                    :rules="[{ required: true, message: 'សូមបញ្ចូល អង្គភាព!' }]">
                    <template #label> អង្គភាព </template>
                    <a-input v-model:value="item.organization" placeholder="អង្គភាព" />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addWorkExperienceForm(3)">
                <template #icon>
                  <PlusOutlined />
                </template>
                <span v-if="form.exp_history_work.work_privatesector.length != 0">បន្ថែម</span>
                <span v-else>បញ្ចូល</span>
              </a-button>
            </a-row>
          </div>

          <!-- end work_privatesector -->
        </a-card>

        <!-- card 2 -->
        <a-card :style="{
          width: '100%',
          borderRadius: '6px',
          padding: '30px 10px ',
          marginTop: '20px',
        }">
          <!-- card title -->
          <template #title>
            ការសរសើរជូនរង្វាន់ ឬការដាក់វិន័យ​
            <span :style="{ color: red }"> *</span>
          </template>

          <div class="box-form">
            <h1 class="card_title">
              ការសរសើរជូនរង្វាន់
              <!-- <span :style="{ color: 'red' }">*</span> -->
            </h1>
            <div v-for="(item, index) in form.exp_history_work.award_praise" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeWorkExperienceForm(4, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item :name="['award_praise', index, 'date']" :rules="[
          { required: true, message: 'សូមជ្រើសរើស កាលបរិច្ឆេទ!' },
        ]">
                    <!-- :rules="[{ required: true, message: 'start_date is required' }]" -->

                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="item.date" :format="dateFormat" />
                  </a-form-item>
                </a-col>

                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item :name="['award_praise', index, 'ministry_of_inst']" :rules="[
          {
            required: true,
            message: 'សូមជ្រើសររើស ក្រសួង ស្ថាប័ន្ត!',
          },
        ]">
                    <template #label> ក្រសួង ស្ថាប័ន្ត </template>
                    <a-select v-model:value="item.ministry_of_inst" show-search placeholder="ក្រសួង ស្ថាប័ន្ត"
                      :options="options_ministry_of_inst" :filter-option="filterOption"
                      @change="handleChangeProvince"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :span="24">
                  <a-form-item :name="['award_praise', index, 'desc']">
                    <template #label> ការពិពណ៌នា </template>
                    <a-textarea placeholder="សូមបំពេញនៅទីនេះ" v-model:value="item.desc" />
                  </a-form-item>
                </a-col>
                <a-col :span="24">
                  <a-form-item :name="['award_praise', index, 'doc_file']" :rules="[
          {
            type: 'array',
            required: true,
            message: 'សូមជ្រើសររើស ឯកសារបញ្ជាក់!',
          },
        ]">
                    <template #label> ឯកសារបញ្ជាក់ </template>
                    <div class="box-form" :style="{ display: 'flex', justifyContent: 'center' }">
                      <a-upload v-model:file-list="item.doc_file" :action="uploadUrl" list-type="picture"
                        :style="{ width: '1200px' }">
                        <a-button>
                          <upload-outlined />
                          Upload
                        </a-button>
                      </a-upload>
                    </div>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addWorkExperienceForm(4)">
                <template #icon>
                  <PlusOutlined />
                </template>
                បន្ថែម
              </a-button>
            </a-row>
          </div>

          <div class="box-form">
            <h1 class="card_title">
              ការដាក់វិន័យ​
              <!-- <span :style="{ color: 'red' }">*</span> -->
            </h1>
            <div v-for="(item, index) in form.exp_history_work.discipline" :key="index" class="child-box-form">
              <a-flex justify="end" align="center">
                <a-button @click="removeWorkExperienceForm(5, index)" class="delete_btn">លុប</a-button>
              </a-flex>

              <a-row :gutter="24">
                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item :name="['discipline', index, 'date']" :rules="[
          {
            required: true,
            message: 'សូមជ្រើសររើស កាលបរិច្ឆេទ!',
          },
        ]">
                    <!-- :rules="[{ required: true, message: 'start_date is required' }]" -->

                    <template #label> កាលបរិច្ឆេទ </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="item.date" :format="dateFormat" />
                  </a-form-item>
                </a-col>

                <a-col :lg="8" :md="8" :sm="24">
                  <a-form-item :name="['discipline', index, 'ministry_of_inst']" :rules="[
          {
            required: true,
            message: 'សូមជ្រើសររើស ក្រសួង ស្ថាប័ន្ត!',
          },
        ]">
                    <template #label> ក្រសួង ស្ថាប័ន្ត </template>
                    <a-select v-model:value="item.ministry_of_inst" show-search placeholder="រាជធានី ឬ ខេត្ត"
                      :options="options_city_province" :filter-option="filterOption"
                      @change="handleChangeProvince"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :span="24">
                  <a-form-item :name="['discipline', index, 'ministry_of_inst']">
                    <template #label> ការពិពណ៌នា </template>
                    <a-textarea placeholder="សូមបំពេញនៅទីនេះ" v-model:value="item.desc" />
                  </a-form-item>
                </a-col>
                <a-col :span="24">
                  <a-form-item :name="['discipline', index, 'doc_file']" :rules="[
          {
            type: 'array',
            required: true,
            message: 'សូមជ្រើសររើស ឯកសារបញ្ជាក់!!',
          },
        ]">
                    <template #label> ឯកសារបញ្ជាក់ </template>
                    <div class="box-form" :style="{ display: 'flex', justifyContent: 'center' }">
                      <a-upload v-model:file-list="item.doc_file" :action="uploadUrl" list-type="picture"
                        :style="{ width: '1200px' }">
                        <a-button>
                          <upload-outlined />
                          Upload
                        </a-button>
                      </a-upload>
                    </div>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>

            <a-row :style="{ marginTop: '20px' }">
              <a-button class="success_btn" @click="addWorkExperienceForm(5)">
                <template #icon>
                  <PlusOutlined />
                </template>
                បន្ថែម
              </a-button>
            </a-row>
          </div>

        </a-card>
      </a-form>
    </template>
    <!-- end_form_step 3 -->

    <!-- Step 4 -->
    <template v-if="current === 3">
      <a-form ref="FormRefStep4" :model="form.info_family" layout="vertical">
        <a-card :style="{ width: '100%', borderRadius: '6px', padding: '30px 10px ' }">
          <!-- start FATHER form-->
          <div class="child-box-form">

            <a-row :gutter="24">
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['father', 'name']" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបំពេញឈ្មោះឱពុក!',
          },
        ]">
                  <template #label> ឈ្មោះឱពុក </template>
                  <a-input v-model:value="form.info_family.father.name" placeholder="ឈ្មោះឱពុក" />
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['father', 'status_alive']" :style="{ float: 'left' }" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស ស្ថានភាព!',
          },
        ]">
                  <template #label> ស្ថានភាព </template>
                  <a-radio-group v-model:value="form.info_family.father.status_alive">
                    <a-radio :value="1">ស្លាប់</a-radio>
                    <a-radio :value="2">រស់</a-radio>
                  </a-radio-group>
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['father', 'dob']" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស ថ្ងៃ ខែ ឆ្នាំកំណើត!',
          },
        ]">
                  <template #label> ថ្ងៃ ខែ ឆ្នាំកំណើត </template>
                  <a-date-picker :style="{ width: '100%' }" v-model:value="form.info_family.father.dob"
                    :format="dateFormat" placeholder="ថ្ងៃ ខែ ឆ្នាំកំណើត" />
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['father', 'job']" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបញ្ចូល មុខរបរឱពុក!',
          },
        ]">
                  <template #label> មុខរបរ </template>
                  <a-input v-model:value="form.info_family.father.job" placeholder="មុខរបរ" />
                </a-form-item>
              </a-col>
            </a-row>

            <!-- start father address -->
            <div class="box-form">
              <h1 class="card_title">
                ទីកន្លែងកំណើត <span :style="{ color: 'red' }">*</span>
                <!-- <span :style="{ color: 'red' }">*</span> -->
              </h1>

              <a-row :gutter="24">
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="father_province" name="father_province">
                    <template #label> រាជធានី ឬ ខេត្ត </template>
                    <a-select v-model:value="form.info_family.father.province" show-search placeholder="រាជធានី ឬ ខេត្ត"
                      :options="options_city_province" :filter-option="filterOption"
                      @change="handleChangeProvince"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="district" name="district">
                    <template #label> ខណ្ឌ ឬ ស្រុក </template>
                    <a-select v-model:value="form.info_persional.district" show-search placeholder="ខណ្ឌ ឬ ស្រុក"
                      :options="options_districts" :filter-option="filterOption"
                      @change="handleChangeDistrict"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="commune" name="commune">
                    <template #label> សង្កាត់ ឬ​ ឃុំ </template>
                    <a-select v-model:value="form.info_persional.commune" show-search placeholder="សង្កាត់ ឬ​ ឃុំ"
                      :options="options_commune" :filter-option="filterOption" @change="handleChangeCommune"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="village" name="village">
                    <template #label> ភូមិ </template>
                    <a-select v-model:value="form.info_persional.village" show-search placeholder="ភូមិ"
                      :options="options_villages" :filter-option="filterOption"
                      @change="handleChangeVillage"></a-select>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>
            <!-- end -->
          </div>
          <!-- end FATHER form-->
          <!-- start MOTHER form-->
          <div class="child-box-form">
            <a-row :gutter="24">
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['mother', 'name']" :rules="[
          { required: true, message: 'សូមមេត្តាបញ្ចូល ឈ្មោះម្តាយ!' }
        ]">
                  <template #label> ឈ្មោះម្តាយ </template>
                  <a-input v-model:value="form.info_family.mother.name" placeholder="ឈ្មោះម្តាយ" />
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['mother', 'status_alive']" :style="{ float: 'left' }" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស ស្ថានភាព!',
          },
        ]">
                  <template #label> ស្ថានភាព </template>
                  <a-radio-group v-model:value="form.info_family.mother.status_alive">
                    <a-radio :value="1">ស្លាប់</a-radio>
                    <a-radio :value="2">រស់</a-radio>
                  </a-radio-group>
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['mother', 'dob']" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាជ្រើសរើស ថ្ងៃ ខែ ឆ្នាំកំណើត!',
          },
        ]">
                  <template #label> ថ្ងៃ ខែ ឆ្នាំកំណើត </template>
                  <a-date-picker :style="{ width: '100%' }" v-model:value="form.info_family.mother.dob"
                    :format="dateFormat" placeholder="ថ្ងៃ ខែ ឆ្នាំកំណើត" />
                </a-form-item>
              </a-col>
              <a-col :lg="12" :md="12" :sm="24">
                <a-form-item :name="['mother', 'job']" :rules="[
          {
            required: true,
            message: 'សូមមេត្តាបញ្ចូល មុខរបរម្តាយ!',
          },
        ]">
                  <template #label> មុខរបរ </template>
                  <a-input v-model:value="form.info_family.mother.job" placeholder="មុខរបរ" />
                </a-form-item>
              </a-col>
            </a-row>


            <!-- start father address -->
            <div class="box-form">
              <h1 class="card_title">
                ទីកន្លែងកំណើត <span :style="{ color: 'red' }">*</span>
              </h1>

              <a-row :gutter="24">
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="father_province" name="father_province">
                    <template #label> រាជធានី ឬ ខេត្ត </template>
                    <a-select v-model:value="form.info_family.father.province" show-search placeholder="រាជធានី ឬ ខេត្ត"
                      :options="options_city_province" :filter-option="filterOption"
                      @change="handleChangeProvince"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="district" name="district">
                    <template #label> ខណ្ឌ ឬ ស្រុក </template>
                    <a-select v-model:value="form.info_persional.district" show-search placeholder="ខណ្ឌ ឬ ស្រុក"
                      :options="options_districts" :filter-option="filterOption"
                      @change="handleChangeDistrict"></a-select>
                  </a-form-item>
                </a-col>

                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="commune" name="commune">
                    <template #label> សង្កាត់ ឬ​ ឃុំ </template>
                    <a-select v-model:value="form.info_persional.commune" show-search placeholder="សង្កាត់ ឬ​ ឃុំ"
                      :options="options_commune" :filter-option="filterOption" @change="handleChangeCommune"></a-select>
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="village" name="village">
                    <template #label> ភូមិ </template>
                    <a-select v-model:value="form.info_persional.village" show-search placeholder="ភូមិ"
                      :options="options_villages" :filter-option="filterOption"
                      @change="handleChangeVillage"></a-select>
                  </a-form-item>
                </a-col>
              </a-row>
            </div>
            <!-- end -->
          </div>
          <!-- endMOTHER FORM -->
        </a-card>

        <a-card :style="{
          width: '100%',
          borderRadius: '6px',
          padding: '30px 10px ',
          marginTop: '20px',
        }">
          <!-- card title -->
          <template #title>
            <h1 class="card_title">
              អំពីស្វាមី ឬភរិយា <span :style="{ color: 'red' }">*</span>
            </h1>
            <p class="card_sub_title">
              តើអ្នកនៅលីវ ឬមានគ្រួសារ? <span :style="{ color: 'red' }">*</span>
            </p>
            <a-flex>
              <a-form-item name="marital_status_alive" :style="{ float: 'left' }">
                <a-radio-group v-model:value="form.info_family.marital_info.marital_status">
                  <a-radio :value="1">មានគ្រួសារ</a-radio>
                  <a-radio :value="2">នៅលីវ</a-radio>
                </a-radio-group>
              </a-form-item>
            </a-flex>
          </template>

          <div v-if="form.info_family.marital_info.marital_status !== 2">
            <!-- start FATHER form-->
            <div class="child-box-form">

              <a-row :gutter="24">
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="marital_name" name="marital_name">
                    <template #label> ឈ្មោះ </template>
                    <a-input v-model:value="form.info_family.marital_info.name" placeholder="នាមត្រកូល និងនាមខ្លួន" />
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item name="marital_status_alive" :style="{ float: 'left' }">
                    <template #label> ស្ថានភាព </template>
                    <a-radio-group v-model:value="form.info_family.marital_info.status_alive">
                      <a-radio :value="1">ស្លាប់</a-radio>
                      <a-radio :value="2">រស់</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item name="father_dob">
                    <template #label> ថ្ងៃ ខែ ឆ្នាំកំណើត </template>
                    <a-date-picker :style="{ width: '100%' }" v-model:value="form.info_family.marital_info.dob"
                      :format="dateFormat" placeholder="ថ្ងៃ ខែ ឆ្នាំកំណើត" />
                  </a-form-item>
                </a-col>
                <a-col :lg="12" :md="12" :sm="24">
                  <a-form-item ref="marital_job" name="marital_job">
                    <template #label> មុខរបរ </template>
                    <a-input v-model:value="form.info_family.marital_info.dob" placeholder="មុខរបរ" />
                  </a-form-item>
                </a-col>
              </a-row>
              <!-- start father address -->
              <div class="box-form">
                <h1 class="card_title">
                  ទីកន្លែងកំណើត <span :style="{ color: 'red' }">*</span>
                  <!-- <span :style="{ color: 'red' }">*</span> -->
                </h1>

                <a-row :gutter="24">
                  <a-col :lg="12" :md="12" :sm="24">
                    <a-form-item ref="marital_province" name="marital_province">
                      <template #label> រាជធានី ឬ ខេត្ត </template>
                      <a-select v-model:value="form.info_family.marital_info.province" show-search
                        placeholder="រាជធានី ឬ ខេត្ត" :options="options_city_province" :filter-option="filterOption"
                        @change="handleChangeProvince"></a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :lg="12" :md="12" :sm="24">
                    <a-form-item ref="marital_district" name="marital_district">
                      <template #label> ខណ្ឌ ឬ ស្រុក </template>
                      <a-select v-model:value="form.info_family.marital_info.district" show-search
                        placeholder="ខណ្ឌ ឬ ស្រុក" :options="options_districts" :filter-option="filterOption"
                        @change="handleChangeDistrict"></a-select>
                    </a-form-item>
                  </a-col>

                  <a-col :lg="12" :md="12" :sm="24">
                    <a-form-item ref="commune" name="commune">
                      <template #label> សង្កាត់ ឬ​ ឃុំ </template>
                      <a-select v-model:value="form.info_family.marital_info.commune" show-search
                        placeholder="សង្កាត់ ឬ​ ឃុំ" :options="options_commune" :filter-option="filterOption"
                        @change="handleChangeCommune"></a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :lg="12" :md="12" :sm="24">
                    <a-form-item ref="village" name="village">
                      <template #label> ភូមិ </template>
                      <a-select v-model:value="form.info_family.marital_info.village" show-search placeholder="ភូមិ"
                        :options="options_villages" :filter-option="filterOption"
                        @change="handleChangeVillage"></a-select>
                    </a-form-item>
                  </a-col>
                </a-row>
              </div>
              <!-- end -->
            </div>
            <!-- end FATHER form-->

            <!-- start Child form-->
            <div class="child-box-form">
              <h1 class="card_title">ព័ត៌មានកូន</h1>
              <div v-for="(item, index) in form.info_family.child_info" :key="index" class="child-box-form">
                <a-flex justify="end" align="center">
                  <a-button @click="removeChildForm(index)" class="delete_btn">លុប</a-button>
                </a-flex>
                <a-row :gutter="24">
                  <a-col :lg="12" :md="12" :sm="24" :xs="24">
                    <a-form-item :name="['child_info', index, 'name']">
                      <template #label> ឈ្មោះកូន </template>
                      <a-input v-model:value="item.name" placeholder="ឈ្មោះកូន" />
                    </a-form-item>
                  </a-col>
                  <a-col :lg="12" :md="12" :sm="24" :xs="24">
                    <a-form-item :name="['child_info', index, 'dob']">
                      <template #label> ថ្ងៃ ខែ ឆ្នាំកំណើត </template>
                      <a-date-picker :style="{ width: '100%' }" v-model:value="item.dob" :format="dateFormat"
                        placeholder="ថ្ងៃ ខែ ឆ្នាំកំណើត" />
                    </a-form-item>
                  </a-col>
                  <a-col :lg="12" :md="12" :sm="24" :xs="24">
                    <a-form-item :name="['child_info', index, 'sex']" :style="{ float: 'left' }">
                      <template #label> ភេទ </template>
                      <a-radio-group v-model:value="item.sex">
                        <a-radio :value="1">ស្រី</a-radio>
                        <a-radio :value="2">ប្រុស</a-radio>
                      </a-radio-group>
                    </a-form-item>
                  </a-col>
                  <a-col :span="24">
                    <a-form-item :name="['child_info', index, 'job']">
                      <template #label> មុខរបរ </template>
                      <a-input v-model:value="item.job" placeholder="មុខរបរកូន" />
                    </a-form-item>
                  </a-col>
                </a-row>

              </div>
              <a-row :style="{ marginTop: '20px' }">
                <a-button class="success_btn" @click="addChildForm()">
                  <template #icon>
                    <PlusOutlined />
                  </template>

                  <span v-if="form.info_family.child_info.length != 0">បន្ថែម</span>
                  <span v-else>បញ្ចូល</span>
                </a-button>
              </a-row>
            </div>
            <!-- endMOTHER FORM -->
          </div>
        </a-card>
      </a-form>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { MoreOutlined, PlusOutlined } from "@ant-design/icons-vue";
import {useToggleMenuStore} from "~/stores/toggleMenuStore";
const store = useToggleMenuStore();
definePageMeta({
  layout: "app",
});

// variables

const router = useRouter();
const type = ref(1);
const formRef = ref();
const current = ref(2);
const imageUrl = ref("");
const uploadUrl = "https://www.mocky.io/v2/5cc8019d300000980a055e76";

const treeData = ref([
  {
    name: 'parent 1',
    value: 'parent 1',
    children: [
      {
        name: 'parent 1-0',
        value: 'parent 1-0',
        children: [
          {
            name: 'my leaf',
            value: 'leaf1',
          },
          {
            name: 'your leaf',
            value: 'leaf2',
          },
        ],
      },
      {
        name: 'parent 1-1',
        value: 'parent 1-1',
      },
    ],
  },
]);
// form
const form = reactive({
  info_persional: {
    img_profile: [],
    identity_card: "",
    full_name: null,
    eng_name: "",
    sex: 1,
    ethnicity: "",
    national: "",
    dob: "",
    id_num_civil_serv: "",
    id_card_civil_serv: "",
    num_phone: "",
    city_province: null,
    district: null,
    commune: null,
    village: null,
    cur_permanent_city_province: null,
    cur_permanent_city_district: null,
    cur_permanent_city_commune: null,
    cur_permanent_city_village: null,
    street_num: "",
    house_num: "",
  },
  info_education: {
    general_edu: [
      {
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      }
    ],
    vocational_training: [
      {
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      }
    ],
    lang_roficiency: [
      {
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      }
    ],
    essential_courses: [
      {
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      }
    ],
  },
  exp_history_work: {
    work_history: {
      date_into_state: "",
      date_curr_appointment: "",
      curr_position: "",
      organization: null,
      type_framework: ""
    },
    exp_work_ministry: [
      {
        start_date: "",
        position: "",
        organization: ""
      }
    ],
    any_exp_history_work: [
      {
        start_date: "",
        position: "",
        organization: ""
      }
    ],
    work_privatesector: [
      {
        start_date: "",
        position: "",
        organization: ""
      }
    ],
    award_praise: [
      {
        date: "",
        ministry_of_inst: null,
        desc: "",
        doc_file: [],
      }
    ],
    discipline: [
      {
        date: "",
        ministry_of_inst: null,
        desc: "",
        doc_file: [],
      }
    ],
  },
  info_family: {
    father: {
      name: "",
      status_alive: 1,
      dob: "",
      job: "",
      province: null,
      district: "",
      commune: "",
      village: "",
    },
    mother: {
      name: "",
      status_alive: 1,
      dob: "",
      job: "",
      province: null,
      district: null,
      commune: null,
      village: null,
    },
    //1 marriaged, 2 single
    marital_info: {
      marital_status: 1,
      name: "",
      status_alive: 1,
      dob: "",
      job: "",
      province: null,
      district: null,
      commune: null,
      village: null,
    },
    child_info: [
      {
        name: "",
        dob: "",
        sex: 1,
        job: "",
      },
    ],
  },
});
const dateFormat = "YYYY/MM/DD";

// province_data
const options_city_province = ref([
  {
    value: 1,
    label: "Phnompenh",
  },
  {
    value: 2,
    label: "Takeo",
  },
  {
    value: 3,
    label: "Komput",
  },
]);
// district data
const options_districts = ref([
  {
    value: 1,
    province_id: 2,
    label: "Somroang",
  },
  {
    value: 2,
    province_id: 1,
    label: "Tekthla",
  },
  {
    value: 3,
    province_id: 3,
    label: "Chhuk",
  },
]);

// commune
const options_commune = ref([
  {
    value: 1,
    province_id: 2,
    district: 1,
    label: "Khvav",
  },
  {
    value: 2,
    province_id: 1,
    district: 2,
    label: "SenSok",
  },
  {
    value: 3,
    province_id: 3,
    district: 3,
    label: "Chhuk",
  },
]);
// commune
const options_villages = ref([
  {
    value: 1,
    province_id: 2,
    district: 3,
    label: "Khvav",
  },
  {
    value: 2,
    province_id: 1,
    label: "SenSok",
  },
  {
    value: 3,
    province_id: 3,
    label: "Chhuk",
  },
]);

const options_organizations = ref([
  {
    value: 1,
    label: "Test",
  },
  {
    value: 2,
    label: "Test",
  },
  {
    value: 3,
    label: "Test",
  },
]);
const options_curr_positions = ref([
  {
    value: 1,
    label: "Test",
  },
  {
    value: 2,
    label: "Test",
  },
  {
    value: 3,
    label: "Test",
  },
]);
const options_type_framework = ref([
  {
    value: 1,
    label: "Test",
  },
  {
    value: 2,
    label: "Test",
  },
  {
    value: 3,
    label: "Test",
  },
]);
const options_ministry_of_inst = ref([
  {
    value: 1,
    label: "Test",
  },
  {
    value: 2,
    label: "Test",
  },
  {
    value: 3,
    label: "Test",
  },
]);

// filterFunction
const filterOption = (input, option) => {
  return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0;
};
//****  handle any change Select Address *****/

// handle any change province
const handleChangeProvince = (value) => {
  console.log(`selected ${value}`);
};

// handle any change district
const handleChangeDistrict = (value) => {
  console.log(`selected ${value}`);
};

// handle any change commune
const handleChangeCommune = (value) => {
  console.log(`selected ${value}`);
};
// handle any change village
const handleChangeVillage = (value) => {
  console.log(`selected ${value}`);
};

//****  handle any change province *****/

// handle any change province
const handleChangeCurrentPermanentCityPro = (value) => {
  console.log(`selected ${value}`);
};

// handle any change district
const handleChangeCurrentPermanentDistrict = (value) => {
  console.log(`selected ${value}`);
};

// handle any change commune
const handleChangeCurrentPermanentCommune = (value) => {
  console.log(`selected ${value}`);
};
// handle any change village
const handleChangeCurrentPermanentVillage = (value) => {
  console.log(`selected ${value}`);
};

//*** Handle Image Upload*/
const handleFileChange = (info) => {
  const file = info.file.originFileObj || info.file;
  const reader = new FileReader();
  reader.onload = (e) => {
    imageUrl.value = e.target.result;
  };
  reader.readAsDataURL(file);
};

const beforeUpload = (file) => {
  const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
  if (!isJpgOrPng) {
    message.error("You can only upload JPG/PNG file!");
    imageUrl.value = "";
    return Upload.LIST_IGNORE;
  }
  return isJpgOrPng;
};

const deleteImage = () => {
  imageUrl.value = "";
};

//*** handle function in step2 ***/
const addEducationForm = (section_form) => {
  switch (section_form) {
    case 1:
      form.info_education.general_edu.push({
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      });
      break;
    case 2:
      form.info_education.vocational_training.push({
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      });
      break;

    case 3:
      form.info_education.lang_roficiency.push({
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      });
      break;

    case 4:
      form.info_education.essential_courses.push({
        level_education: "",
        country: "",
        train_institution: "",
        degree_obtained: "",
        date_education: [],
      });
      break;
    default:
      break;
  }
};
const removeEducationForm = (section_form, index) => {
  switch (section_form) {
    case 1:
      form.info_education.general_edu.splice(index, 1);
      break;
    case 2:
      form.info_education.vocational_training.splice(index, 1);
      break;
    case 3:
      form.info_education.lang_roficiency.splice(index, 1);
      break;
    case 4:
      form.info_education.essential_courses.splice(index, 1);
      break;
    default:
      break;
  }
};
//*** end in step2 ***/

// function to handle step 3
const addWorkExperienceForm = (section_form) => {
  switch (section_form) {
    case 1:
      form.exp_history_work.exp_work_ministry.push({
        start_date: "",
        position: "",
        organization: "",
      });
      break;
    case 2:
      form.exp_history_work.any_exp_history_work.push({
        start_date: "",
        position: "",
        organization: "",
      });
      break;

    case 3:
      form.exp_history_work.work_privatesector.push({
        start_date: "",
        position: "",
        organization: "",
      });
      break;

    case 4:
      form.exp_history_work.award_praise.push({
        date: "",
        ministry_of_inst: null,
        desc: "",
        doc_file: [],
      });
      break;
    case 5:
      form.exp_history_work.discipline.push({
        date: "",
        ministry_of_inst: null,
        desc: "",
        doc_file: [],
      });
      break;
    default:
      break;
  }
};

const removeWorkExperienceForm = (section_form, index) => {
  switch (section_form) {
    case 1:
      form.exp_history_work.exp_work_ministry.splice(index, 1);
      break;
    case 2:
      form.exp_history_work.any_exp_history_work.splice(index, 1);
      break;
    case 3:
      form.exp_history_work.work_privatesector.splice(index, 1);
      break;
    case 4:
      form.exp_history_work.award_praise.splice(index, 1);
      break;
    case 5:
      form.exp_history_work.discipline.splice(index, 1);
      break;
    default:
      break;
  }
};
//*** end in step3 ***/

//*** handle function add remove child form ***/
const addChildForm = () => {
  form.info_family.child_info.push({
    start_date: "",
    position: "",
    organization: ""
  });
}
const removeChildForm = (index) => {
  form.info_family.child_info.splice(index, 1);
}

// step
const steps = [
  {
    title: "ព័ត៌មានផ្ទាល់ខ្លួន",
  },
  {
    title: "កំរិតវប្បធម៌ និងបណ្តុះបណ្តាល",
  },
  {
    title: "ប្រវត្តិ និងបទពិសោធន៍ការងារ",
  },
  {
    title: "ព័ត៌មានគ្រួសារ",
  },
];

const FormRefStep1 = ref(null);
const FormRefStep2 = ref(null);
const FormRefStep3 = ref(null);
const FormRefStep4 = ref(null);

// validation
const rules = {
  name: [
    {
      required: true,
      message: "សូមមេត្តាបំពេញឈ្មោះអង្គភាព",
      trigger: "change",
    },
  ],
  unit_of_head: [
    {
      required: true,
      message: "សូមមេត្តាជ្រើសរើសប្រធានអង្គភាព",
      trigger: "change",
    },
  ],
};  

// functions
const next = () => {
  // check validation
  if (current.value == 0) {
    // step 1
    FormRefStep1.value
      .validate()
      .then(() => {
        if (current.value < steps.length - 1) {
          current.value++;
        }
      })
      .catch((error) => {
        console.error("Validation failed:", error);
      });
  } else if (current.value == 1) {
    // step 2
    FormRefStep2.value
      .validate()
      .then(() => {
        if (current.value < steps.length - 1) {
          current.value++;
        }
      })
      .catch((error) => {
        console.error("Validation failed:", error);
      });
  } else if (current.value == 2) {
    // step 3
    FormRefStep3.value
      .validate()
      .then(() => {
        if (current.value < steps.length - 1) {
          current.value++;
        }
      })
      .catch((error) => {
        console.error("Validation failed:", error);
      });
  }
  else {

  }
};
const prev = () => {
  if (current.value > 0) {
    current.value--;
  }
};

// cancel Action
const cancelAction = () => {
  router.push("/employee");
};

// the finish update insert form
const finishAllOrganization = () => {
  FormRefStep4.value
    .validate()
    .then(() => {
      // api insert form 
      
      router.push('/employee')
      message.success("បង្កើតអង្គភាព ជោគជ័យ!");
    })
    .catch((error) => {
      console.error("Validation failed:", error);
    });
  // api insert and update
};
</script>

<style scoped>
.contentheader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.steps-content {
  border: 1px dashed #e9e9e9;
  border-radius: 6px;
  background-color: #fafafa;
  min-height: 200px;
  text-align: center;
}

.steps-action {
  display: flex;
  gap: 8px;
  /* Add space between buttons */
}

.custom-steps {
  padding-left: 10%;
  padding-right: 10%;
}

:deep(.custom-steps .ant-steps-item-process .ant-steps-item-icon) {
  background-color: rgba(5, 32, 102, 1);
}

:deep(.custom-steps .ant-steps-item-subtitle) {
  display: block !important;
  margin-inline-start: 0px !important;
}

[data-theme="dark"] .steps-content {
  background-color: #2f2f2f;
  border: 1px dashed #404040;
}

/* avatar */
.upload-container {
  display: flex;
  align-items: center;
}

.custom-avatar {
  position: relative;
  width: 100px;
  height: 100px;
  border: 1px solid #d9d9d9;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 16px;
  border-radius: 6px;
  padding: 2px;
}

.custom-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.custom-avatar.empty {
  color: #999;
  font-size: 11px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.delete-icon {
  position: absolute;
  top: -5px;
  right: -7px;
  font-size: 10px;
  color: #fff;
  background-color: rgb(175, 175, 175);
  border-radius: 50%;
  cursor: pointer;
}

/* Styles for the modal */
.modal {
  display: block;
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  overflow: auto;
}

.modal-content {
  background-color: #fefefe;
  margin: 10% auto;
  padding: 20px;
  border: 1px solid #ccc;
  width: 60%;
  max-width: 500px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 5px;
}

.close-btn {
  color: #aaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
  cursor: pointer;
}

.close-btn:hover,
.close-btn:focus {
  color: black;
  text-decoration: none;
  cursor: pointer;
}

.add-button {
  margin-top: 10px;
  cursor: pointer;
  position: absolute;
  bottom: 35px;
  right: -40px;
}

.add-button_under {
  margin-top: 10px;
  cursor: pointer;
  position: absolute;
  bottom: -41px;
}

.edit-btn,
.delete-btn,
.add-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
}

.edit-btn:hover,
.delete-btn:hover,
.add-btn:hover {
  background-color: #0056b3;
}

.upload-list-inline :deep(.ant-upload-list-item) {
  float: left;
  width: 200px;
  margin-right: 8px;
}
</style>
