<template>
    <v-app-bar scroll-behavior="elevate" height="80" color="white">
      <v-spacer></v-spacer>
      <v-btn to="/home" size="small" class="mr-3" variant="flat">Portfolio</v-btn>
      <v-btn to="/transactions" size="small" class="mr-3" variant="flat">Transactions</v-btn>
      <v-btn to="/login" color="error" @click="logout()" size="small" variant="flat">Logout</v-btn>
    </v-app-bar>

</template>

<script>
/**
 * App wide header allowing user to switch pages and logout.abnf
 * @component
 */

export default {
  computed: {
    name() {
      return this.$store.state.user.name
    }
  },
  methods: {
    /** 
     * Clear state variables and sessionStorage and user user to /login
     * 
     * @public
    */
    logout() {
      this.$store.state.token = '';
      this.$store.state.symbols = '';
      this.$store.state.user.name = '';
      this.$store.state.user.email = '';
      this.$store.state.user.cash = '';
      this.$store.state.user.transactions = [];
      this.$store.state.user.portfolio = [];
      this.$store.state.ohlc = {};

      sessionStorage.clear();


      this.$router.push('/login');
    }
  }
}
</script>

<style lang="scss" scoped>

</style>