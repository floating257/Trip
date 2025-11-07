import { defineStore } from "pinia";
import { getHotSuggests, getCategories, getHomeHouseList } from "@/services/modules/home";

const useHomeStore = defineStore("home",{
    state: () => ({
        hotSuggests: [],
        categories: [],
        currentPage: 1,
        houseList: []
    }),
    // 发送网络请求
    actions:{
     async fetchHotSuggests(){
        const res = await getHotSuggests()
        this.hotSuggests = res.data
     },
     async fetchCategories(){
        const res = await getCategories()
        // console.log("categories",res);
        this.categories = res.data
     },
     async fetchHouselistData(){
        const res = await getHomeHouseList(this.currentPage)
      //   console.log("HouselistData",res);
        this.houseList.push(...res.data)
        this.currentPage++
     }

    }

})

export default useHomeStore