<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style lang="scss">

body{
  margin: 0px !important;
  padding: 0px !important;
  min-height: 100vh;
  letter-spacing: -.1px;
}
.contentheader{
  padding-bottom: 10px;
}
.contentheader h1 {
  font-size: 22px;
  margin: 2px;
}

.ant-input-suffix {
  order: 1;
}

.ant-table-footer {
  display: flex;
  justify-content: end;
  background-color: #ffffff !important; /* Custom background color */
}
.ant-pagination .ant-pagination-item-active a {
  color: white;
  background-color: rgba(5, 32, 102, 1);
  border-radius: 5px;
}
:where(.css-dev-only-do-not-override-16pw25h).ant-pagination .ant-pagination-item-active {
     border: none;
    
}
.custom-footer {
  color: #fff; /* Adjust text color if needed */
}
.action_column{
  margin: 0;
  padding: 0;
  width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* a-form */
.title_modal{
  font-weight: 700;
  font-size: 22px;
  line-height: 27px;
  color:rgba(75, 70, 92, 1);
}
.sub_title_modal{
  font-weight: 700;
  font-size: 12px;
  line-height: 0px;
  color:rgba(75, 70, 92, 1);
  margin-bottom: 30px;
}

/* button */
.next_btn{
  color: white;
  background-color: rgba(5, 32, 102, 1);
}
.cancel_btn{
  color: rgba(168, 170, 174, 1);
  background-color: rgba(168, 170, 174, 0.24);
}
.back_btn{
  color: white;
  background-color: rgba(0, 0, 0, 0.65);
}
.success_btn{
  color: white;
  background-color: rgba(5, 32, 102, 1);
}
.delete_btn{
  color: white;
  background-color: rgba(255, 76, 81, 1);
}
.export_btn{
  color: rgba(168, 170, 174, 1);
  background-color: rgba(168, 170, 174, 0.24);
}

/* card */
.card_title{
  font-weight: 700;
  font-size: 16px;
  line-height: 27px;
  color:rgba(75, 70, 92, 1);
  text-align: left;
}
.card_sub_title{
  font-weight: 700;
  font-size: 12px;
  line-height: 0px;
  color:rgba(75, 70, 92, 1);
}

/* form */
.box-form{
  border: 1px solid rgba(168, 170, 174, 1);
  padding: 40px;
  border-radius: 6px;
  margin-top: 20px
}
.child-box-form{
  margin-top: 20px;
  border: 1px solid rgba(168, 170, 174, 1);
  padding: 20px;
  border-radius: 6px;
}


// tables
.table-responsive {
 
  overflow-y: hidden;
  a-table {
    overflow-x: auto;
  }
}
.table-responsive ::-webkit-scrollbar {
  height: 8px;
}
.table-responsive ::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}
.table-responsive ::-webkit-scrollbar-track {
  background-color: rgba(0, 0, 0, 0.1);
}
.action-column  {
  display: flex;
  justify-items: center;
  align-items: center;
    padding: 0px !important;
    margin: 0px !important;
}
.action-column .ant-btn {
  padding: 2   px;
}
:where(.css-dev-only-do-not-override-16pw25h).ant-layout .ant-layout-footer {
  padding: 0px !important;
}
@media (max-width: 992px) {
}
</style>
