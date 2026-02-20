<template>
  <a-flex class="footer-flex" justify="space-between" align="center">
    <p>
      &copy; 2024, អភិវឌ្ឍន៍​ ដោយ​ 
      <span class="highlighted-text">អគ្គនាយក​ដ្ឋាន​បច្ចេកវិទ្យា​ឌីជីថល​ និង​ផ្សព្វផ្សាយ​អប់រំ​​</span>
    </p>
    <div>ជំនាន់ 1.0.0</div>
  </a-flex>
</template>
<script lang="ts" setup>
</script>

<style scoped lang="scss">
.footer-flex {
  padding: 0px 20px;
  font-size: 12px;
  
  p {
    margin: 0;
    flex: 1;
    
    .highlighted-text {
      color: rgba(5, 32, 102, 1) !important;
      font-weight: 800;
    }
  }

  div {
    font-size: 12px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;

    p {
      margin-bottom: 10px;
    }

    div {
      align-self: flex-end;
    }
  }
}
</style>
