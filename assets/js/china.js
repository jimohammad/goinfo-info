const universities = [
            { name: "Peking University", location: "Beijing", rank: 1, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://english.pku.edu.cn/" },
            { name: "Tsinghua University", location: "Beijing", rank: 2, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://www.tsinghua.edu.cn/en/" },
            { name: "Shanghai Jiao Tong University", location: "Shanghai", rank: 3, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://en.sjtu.edu.cn/" },
            { name: "Fudan University", location: "Shanghai", rank: 4, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://www.fudan.edu.cn/en/" },
            { name: "Zhejiang University", location: "Hangzhou", rank: 5, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://www.zju.edu.cn/english/" },
            { name: "Nanjing University", location: "Nanjing", rank: 6, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://www.nju.edu.cn/en/" },
            { name: "University of Science and Technology of China", location: "Hefei", rank: 7, kwStatus: "active", kwNote: "All majors except medical", is985: true, is211: true, isDFC: true, isC9: true, url: "https://en.ustc.edu.cn/" },
            { name: "Renmin (People's) University of China", location: "Beijing", rank: 8, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.ruc.edu.cn/" },
            { name: "Beihang University (BUAA)", location: "Beijing", rank: 9, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://ev.buaa.edu.cn/" },
            { name: "China Agricultural University", location: "Beijing", rank: 10, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.cau.edu.cn/" },
            { name: "Beijing Normal University", location: "Beijing", rank: 11, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.bnu.edu.cn/" },
            { name: "Nankai University", location: "Tianjin", rank: 12, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.nankai.edu.cn/" },
            { name: "Tianjin University", location: "Tianjin", rank: 13, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.tju.edu.cn/" },
            { name: "Dalian University of Technology", location: "Dalian", rank: 14, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.dlut.edu.cn/" },
            { name: "Jilin University", location: "Changchun", rank: 15, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.jlu.edu.cn/" },
            { name: "Southeast University", location: "Nanjing", rank: 16, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www.seu.edu.cn/english/" },
            { name: "Xiamen University", location: "Xiamen", rank: 17, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.xmu.edu.cn/" },
            { name: "Shandong University", location: "Jinan", rank: 18, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www.en.sdu.edu.cn/" },
            { name: "Wuhan University", location: "Wuhan", rank: 19, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.whu.edu.cn/" },
            { name: "Central South University", location: "Changsha", rank: 20, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.csu.edu.cn/" },
            { name: "Sun Yat-sen University", location: "Guangzhou", rank: 21, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www.sysu.edu.cn/sysuen/" },
            { name: "South China University of Technology", location: "Guangzhou", rank: 22, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www.scut.edu.cn/en/" },
            { name: "Sichuan University", location: "Chengdu", rank: 23, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.scu.edu.cn/" },
            { name: "Xi'an Jiaotong University", location: "Xi'an", rank: 24, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: true, url: "https://en.xjtu.edu.cn/" },
            { name: "Lanzhou University", location: "Lanzhou", rank: 25, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://global.lzu.edu.cn/" },
            { name: "South China Agricultural University", location: "Guangzhou", rank: 26, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: false, isDFC: true, isC9: false, url: "https://english.scau.edu.cn/" },
            { name: "Shanghai University", location: "Shanghai", rank: 27, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.shu.edu.cn/" },
            { name: "Shanghai University of Finance and Economics", location: "Shanghai", rank: 28, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.sufe.edu.cn/" },
            { name: "University of International Business and Economics", location: "Beijing", rank: 29, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.uibe.edu.cn/" },
            { name: "University of Science and Technology Beijing", location: "Beijing", rank: 30, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.ustb.edu.cn/" },
            { name: "Beijing Forestry University", location: "Beijing", rank: 31, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.bjfu.edu.cn/" },
            { name: "Beijing University of Chemical Technology", location: "Beijing", rank: 32, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.buct.edu.cn/" },
            { name: "China University of Political Science and Law", location: "Beijing", rank: 33, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.cupl.edu.cn/" },
            { name: "East China University of Science and Technology", location: "Shanghai", rank: 34, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ecust.edu.cn/en/" },
            { name: "Nanjing Agricultural University", location: "Nanjing", rank: 35, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.njau.edu.cn/" },
            { name: "Peking Union Medical College", location: "Beijing", rank: 36, kwStatus: "removed", kwNote: "No longer listed", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.pumc.edu.cn/" },
            { name: "Harbin Institute of Technology", location: "Harbin", rank: 37, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: true, url: "https://en.hit.edu.cn/" },
            { name: "Huazhong University of Science and Technology", location: "Wuhan", rank: 38, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.hust.edu.cn/" },
            { name: "Tongji University", location: "Shanghai", rank: 39, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.tongji.edu.cn/" },
            { name: "Beijing Jiaotong University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.bjtu.edu.cn/" },
            { name: "Beijing University of Technology", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.bjut.edu.cn/" },
            { name: "Beijing Institute of Technology", location: "Beijing", rank: null, kwStatus: "removed", kwNote: "No longer listed", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.bit.edu.cn/" },
            { name: "Beijing University of Posts and Telecommunications", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.bupt.edu.cn/" },
            { name: "Beijing University of Chinese Medicine", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.bucm.edu.cn/" },
            { name: "Capital Normal University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://eng.cnu.edu.cn/" },
            { name: "Beijing Foreign Studies University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.bfsu.edu.cn/" },
            { name: "Communication University of China", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.cuc.edu.cn/" },
            { name: "Central University of Finance and Economics", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.cufe.edu.cn/" },
            { name: "China Foreign Affairs University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.cfau.edu.cn/" },
            { name: "People's Public Security University of China", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.ppsuc.edu.cn/" },
            { name: "Beijing Sport University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.bsu.edu.cn/" },
            { name: "Central Conservatory of Music", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ccom.edu.cn/" },
            { name: "China Conservatory of Music", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.ccmusic.edu.cn/" },
            { name: "Central Academy of Fine Arts", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://global.cafa.edu.cn/" },
            { name: "Central Academy of Drama", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.chntheatre.edu.cn/" },
            { name: "Minzu University of China", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www.muc.edu.cn/" },
            { name: "Tiangong University", location: "Tianjin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.tiangong.edu.cn/" },
            { name: "Tianjin Medical University", location: "Tianjin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.tmu.edu.cn/" },
            { name: "Tianjin University of Traditional Chinese Medicine", location: "Tianjin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.tjutcm.edu.cn/" },
            { name: "North China Electric Power University", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.ncepu.edu.cn/" },
            { name: "Hebei University of Technology", location: "Tianjin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://eweb.hebut.edu.cn/" },
            { name: "Shanxi University", location: "Taiyuan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.sxu.edu.cn/" },
            { name: "Taiyuan University of Technology", location: "Taiyuan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.tyut.edu.cn/" },
            { name: "Inner Mongolia University", location: "Hohhot", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.imu.edu.cn/" },
            { name: "Liaoning University", location: "Shenyang", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.lnu.edu.cn/" },
            { name: "Northeastern University", location: "Shenyang", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.neu.edu.cn/" },
            { name: "Dalian Maritime University", location: "Dalian", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.dlmu.edu.cn/" },
            { name: "Yanbian University", location: "Yanji", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ybu.edu.cn/" },
            { name: "Northeast Normal University", location: "Changchun", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.nenu.edu.cn/" },
            { name: "Harbin Engineering University", location: "Harbin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.hrbeu.edu.cn/" },
            { name: "Northeast Agricultural University", location: "Harbin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.neau.edu.cn/" },
            { name: "Northeast Forestry University", location: "Harbin", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.nefu.edu.cn/" },
            { name: "Donghua University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.dhu.edu.cn/" },
            { name: "Shanghai Ocean University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.shou.edu.cn/eng/" },
            { name: "Shanghai University of Chinese Medicine", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.shutcm.edu.cn/" },
            { name: "East China Normal University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.ecnu.edu.cn/" },
            { name: "Shanghai International Studies University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.shisu.edu.cn/" },
            { name: "Shanghai University of Sport", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.sus.edu.cn/" },
            { name: "Shanghai Conservatory of Music", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.shcmusic.edu.cn/" },
            { name: "Soochow University", location: "Suzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://eng.suda.edu.cn/" },
            { name: "Nanjing University of Aeronautics and Astronautics", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.nuaa.edu.cn/" },
            { name: "Nanjing University of Science and Technology", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.njust.edu.cn/" },
            { name: "China University of Mining and Technology", location: "Xuzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://global.cumt.edu.cn/" },
            { name: "Nanjing University of Posts and Telecommunications", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.njupt.edu.cn/en/" },
            { name: "Hohai University", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.hhu.edu.cn/" },
            { name: "Jiangnan University", location: "Wuxi", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.jiangnan.edu.cn/" },
            { name: "Nanjing Forestry University", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://eng.njfu.edu.cn/" },
            { name: "Nanjing University of Information Science and Technology", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://en.nuist.edu.cn/" },
            { name: "Nanjing Medical University", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.njmu.edu.cn/" },
            { name: "Nanjing University of Chinese Medicine", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.njucm.edu.cn/" },
            { name: "China Pharmaceutical University", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.cpu.edu.cn/" },
            { name: "Nanjing Normal University", location: "Nanjing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.njnu.edu.cn/" },
            { name: "China Academy of Art", location: "Hangzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.caa.edu.cn/" },
            { name: "Anhui University", location: "Hefei", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ahu.edu.cn/" },
            { name: "Hefei University of Technology", location: "Hefei", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.hfut.edu.cn/" },
            { name: "Fuzhou University", location: "Fuzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.fzu.edu.cn/" },
            { name: "Nanchang University", location: "Nanchang", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ncu.edu.cn/" },
            { name: "Ocean University of China", location: "Qingdao", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://eweb.ouc.edu.cn/" },
            { name: "China University of Petroleum (East China)", location: "Qingdao", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.upc.edu.cn/" },
            { name: "Zhengzhou University", location: "Zhengzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.zzu.edu.cn/" },
            { name: "Henan University", location: "Kaifeng", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.henu.edu.cn/" },
            { name: "China University of Geosciences (Wuhan)", location: "Wuhan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.cug.edu.cn/" },
            { name: "Wuhan University of Technology", location: "Wuhan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.whut.edu.cn/" },
            { name: "Huazhong Agricultural University", location: "Wuhan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.hzau.edu.cn/" },
            { name: "Central China Normal University", location: "Wuhan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.ccnu.edu.cn/" },
            { name: "Zhongnan University of Economics and Law", location: "Wuhan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.zuel.edu.cn/" },
            { name: "Xiangtan University", location: "Xiangtan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.xtu.edu.cn/" },
            { name: "Hunan University", location: "Changsha", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://www-en.hnu.edu.cn/" },
            { name: "Hunan Normal University", location: "Changsha", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.hunnu.edu.cn/" },
            { name: "Jinan University", location: "Guangzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.jnu.edu.cn/" },
            { name: "Guangzhou Medical University", location: "Guangzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.gzhmu.edu.cn/" },
            { name: "Guangzhou University of Chinese Medicine", location: "Guangzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.gzucm.edu.cn/" },
            { name: "South China Normal University", location: "Guangzhou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.scnu.edu.cn/" },
            { name: "Hainan University", location: "Haikou", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.hainanu.edu.cn/" },
            { name: "Guangxi University", location: "Nanning", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.gxu.edu.cn/en/" },
            { name: "Chongqing University", location: "Chongqing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.cqu.edu.cn/" },
            { name: "Southwest Jiaotong University", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.swjtu.edu.cn/" },
            { name: "University of Electronic Science and Technology of China", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.uestc.edu.cn/" },
            { name: "Southwest Petroleum University", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.swpu.edu.cn/" },
            { name: "Chengdu University of Technology", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.cdut.edu.cn/" },
            { name: "Sichuan Agricultural University", location: "Ya'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.sicau.edu.cn/" },
            { name: "Chengdu University of Traditional Chinese Medicine", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.cdutcm.edu.cn/" },
            { name: "Southwest University", location: "Chongqing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.swu.edu.cn/" },
            { name: "Southwestern University of Finance and Economics", location: "Chengdu", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://e.swufe.edu.cn/" },
            { name: "Guizhou University", location: "Guiyang", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.gzu.edu.cn/" },
            { name: "Yunnan University", location: "Kunming", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.ynu.edu.cn/" },
            { name: "Tibet University", location: "Lhasa", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.xzu.edu.cn/" },
            { name: "Northwest University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.nwu.edu.cn/index.htm" },
            { name: "Northwestern Polytechnical University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.nwpu.edu.cn/" },
            { name: "Xidian University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.xidian.edu.cn/" },
            { name: "Chang'an University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.chd.edu.cn/" },
            { name: "Northwest A&F University", location: "Yangling", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://en.nwsuaf.edu.cn/" },
            { name: "Shaanxi Normal University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.snnu.edu.cn/" },
            { name: "Qinghai University", location: "Xining", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.qhu.edu.cn/" },
            { name: "Ningxia University", location: "Yinchuan", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.nxu.edu.cn/" },
            { name: "Xinjiang University", location: "Ürümqi", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.xju.edu.cn/" },
            { name: "Shihezi University", location: "Shihezi", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.shzu.edu.cn/" },
            { name: "China University of Mining and Technology, Beijing", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://english.cumtb.edu.cn/" },
            { name: "China University of Petroleum (Beijing)", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.cup.edu.cn/" },
            { name: "China University of Geosciences (Beijing)", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://en.cugb.edu.cn/" },
            { name: "Ningbo University", location: "Ningbo", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.nbu.edu.cn/" },
            { name: "Southern University of Science and Technology", location: "Shenzhen", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.sustech.edu.cn/en/" },
            { name: "ShanghaiTech University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://www.shanghaitech.edu.cn/eng/" },
            { name: "University of Chinese Academy of Sciences", location: "Beijing", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: false, isDFC: true, isC9: false, url: "https://english.ucas.ac.cn/" },
            { name: "National University of Defense Technology", location: "Changsha", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: true, is211: true, isDFC: true, isC9: false, url: "https://english.nudt.edu.cn/" },
            { name: "Naval Medical University", location: "Shanghai", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.smmu.edu.cn/" },
            { name: "Air Force Medical University", location: "Xi'an", rank: null, kwStatus: "none", kwNote: "Not on Kuwait list", is985: false, is211: true, isDFC: true, isC9: false, url: "https://www.fmmu.edu.cn/" }
        ];
        // ---- China University Directory behaviour (redesigned 15 Dec 2026) ----
        // Same filtering, sorting and data as before; adds a card view, a result count,
        // a "reset all" control and pressed-state attributes for accessibility.
        const activeTiers = new Set();
        const KW = {
            active:  { cls: 'kw-active',  label: 'Kuwait Recognised' },
            removed: { cls: 'kw-removed', label: 'Removed (X)' },
            none:    { cls: 'kw-none',    label: 'Not Listed' }
        };
        const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
        const EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

        function esc(s) {
            return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        }

        // Nearest international airport per city (15 Dec 2026). Sources: English Wikipedia airport articles.
        const CITY_AIRPORTS = {"Beijing":{"name":"Beijing Capital International Airport","iata":"PEK","src":"https://en.wikipedia.org/wiki/Beijing_Capital_International_Airport"},"Changchun":{"name":"Changchun Longjia International Airport","iata":"CGQ","src":"https://en.wikipedia.org/wiki/Changchun_Longjia_International_Airport"},"Changsha":{"name":"Changsha Huanghua International Airport","iata":"CSX","src":"https://en.wikipedia.org/wiki/Changsha_Huanghua_International_Airport"},"Chengdu":{"name":"Chengdu Shuangliu International Airport","iata":"CTU","src":"https://en.wikipedia.org/wiki/Chengdu_Shuangliu_International_Airport"},"Chongqing":{"name":"Chongqing Jiangbei International Airport","iata":"CKG","src":"https://en.wikipedia.org/wiki/Chongqing_Jiangbei_International_Airport"},"Dalian":{"name":"Dalian Zhoushuizi International Airport","iata":"DLC","src":"https://en.wikipedia.org/wiki/Dalian_Zhoushuizi_International_Airport"},"Fuzhou":{"name":"Fuzhou Changle International Airport","iata":"FOC","src":"https://en.wikipedia.org/wiki/Fuzhou_Changle_International_Airport"},"Guangzhou":{"name":"Guangzhou Baiyun International Airport","iata":"CAN","src":"https://en.wikipedia.org/wiki/Guangzhou_Baiyun_International_Airport"},"Guiyang":{"name":"Guiyang Longdongbao International Airport","iata":"KWE","src":"https://en.wikipedia.org/wiki/Guiyang_Longdongbao_International_Airport"},"Haikou":{"name":"Haikou Meilan International Airport","iata":"HAK","src":"https://en.wikipedia.org/wiki/Haikou_Meilan_International_Airport"},"Hangzhou":{"name":"Hangzhou Xiaoshan International Airport","iata":"HGH","src":"https://en.wikipedia.org/wiki/Hangzhou_Xiaoshan_International_Airport"},"Harbin":{"name":"Harbin Taiping International Airport","iata":"HRB","src":"https://en.wikipedia.org/wiki/Harbin_Taiping_International_Airport"},"Hefei":{"name":"Hefei Xinqiao International Airport","iata":"HFE","src":"https://en.wikipedia.org/wiki/Hefei_Xinqiao_International_Airport"},"Hohhot":{"name":"Hohhot Shengle International Airport","iata":"HET","src":"https://en.wikipedia.org/wiki/Hohhot_Shengle_International_Airport"},"Jinan":{"name":"Jinan Yaoqiang International Airport","iata":"TNA","src":"https://en.wikipedia.org/wiki/Jinan_Yaoqiang_International_Airport"},"Kaifeng":{"name":"Zhengzhou Xinzheng International Airport","iata":"CGO","src":"https://en.wikipedia.org/wiki/Zhengzhou_Xinzheng_International_Airport"},"Kunming":{"name":"Kunming Changshui International Airport","iata":"KMG","src":"https://en.wikipedia.org/wiki/Kunming_Changshui_International_Airport"},"Lanzhou":{"name":"Lanzhou Zhongchuan International Airport","iata":"LHW","src":"https://en.wikipedia.org/wiki/Lanzhou_Zhongchuan_International_Airport"},"Lhasa":{"name":"Lhasa Gonggar International Airport","iata":"LXA","src":"https://en.wikipedia.org/wiki/Lhasa_Gonggar_Airport"},"Nanchang":{"name":"Nanchang Changbei International Airport","iata":"KHN","src":"https://en.wikipedia.org/wiki/Nanchang_Changbei_International_Airport"},"Nanjing":{"name":"Nanjing Lukou International Airport","iata":"NKG","src":"https://en.wikipedia.org/wiki/Nanjing_Lukou_International_Airport"},"Nanning":{"name":"Nanning Wuxu International Airport","iata":"NNG","src":"https://en.wikipedia.org/wiki/Nanning_Wuxu_International_Airport"},"Ningbo":{"name":"Ningbo Lishe International Airport","iata":"NGB","src":"https://en.wikipedia.org/wiki/Ningbo_Lishe_International_Airport"},"Qingdao":{"name":"Qingdao Jiaodong International Airport","iata":"TAO","src":"https://en.wikipedia.org/wiki/Qingdao_Jiaodong_International_Airport"},"Shanghai":{"name":"Shanghai Pudong International Airport","iata":"PVG","src":"https://en.wikipedia.org/wiki/Shanghai_Pudong_International_Airport"},"Shenyang":{"name":"Shenyang Taoxian International Airport","iata":"SHE","src":"https://en.wikipedia.org/wiki/Shenyang_Taoxian_International_Airport"},"Shenzhen":{"name":"Shenzhen Bao'an International Airport","iata":"SZX","src":"https://en.wikipedia.org/wiki/Shenzhen_Bao%27an_International_Airport"},"Shihezi":{"name":"Ürümqi Tianshan International Airport","iata":"URC","src":"https://en.wikipedia.org/wiki/%C3%9Cr%C3%BCmqi_Tianshan_International_Airport"},"Suzhou":{"name":"Sunan Shuofang International Airport","iata":"WUX","src":"https://en.wikipedia.org/wiki/Sunan_Shuofang_International_Airport"},"Taiyuan":{"name":"Taiyuan Wusu International Airport","iata":"TYN","src":"https://en.wikipedia.org/wiki/Taiyuan_Wusu_International_Airport"},"Tianjin":{"name":"Tianjin Binhai International Airport","iata":"TSN","src":"https://en.wikipedia.org/wiki/Tianjin_Binhai_International_Airport"},"Wuhan":{"name":"Wuhan Tianhe International Airport","iata":"WUH","src":"https://en.wikipedia.org/wiki/Wuhan_Tianhe_International_Airport"},"Wuxi":{"name":"Sunan Shuofang International Airport","iata":"WUX","src":"https://en.wikipedia.org/wiki/Sunan_Shuofang_International_Airport"},"Xi'an":{"name":"Xi'an Xianyang International Airport","iata":"XIY","src":"https://en.wikipedia.org/wiki/Xi%27an_Xianyang_International_Airport"},"Xiamen":{"name":"Xiamen Gaoqi International Airport","iata":"XMN","src":"https://en.wikipedia.org/wiki/Xiamen_Gaoqi_International_Airport"},"Xiangtan":{"name":"Changsha Huanghua International Airport","iata":"CSX","src":"https://en.wikipedia.org/wiki/Changsha_Huanghua_International_Airport"},"Xining":{"name":"Xining Caojiabao International Airport","iata":"XNN","src":"https://en.wikipedia.org/wiki/Xining_Caojiabao_International_Airport"},"Xuzhou":{"name":"Xuzhou Guanyin International Airport","iata":"XUZ","src":"https://en.wikipedia.org/wiki/Xuzhou_Guanyin_International_Airport"},"Ya'an":{"name":"Chengdu Shuangliu International Airport","iata":"CTU","src":"https://en.wikipedia.org/wiki/Chengdu_Shuangliu_International_Airport"},"Yangling":{"name":"Xi'an Xianyang International Airport","iata":"XIY","src":"https://en.wikipedia.org/wiki/Xi%27an_Xianyang_International_Airport"},"Yanji":{"name":"Yanji Chaoyangchuan International Airport","iata":"YNJ","src":"https://en.wikipedia.org/wiki/Yanji_Chaoyangchuan_International_Airport"},"Yinchuan":{"name":"Yinchuan Hedong International Airport","iata":"INC","src":"https://en.wikipedia.org/wiki/Yinchuan_Hedong_International_Airport"},"Zhengzhou":{"name":"Zhengzhou Xinzheng International Airport","iata":"CGO","src":"https://en.wikipedia.org/wiki/Zhengzhou_Xinzheng_International_Airport"},"Ürümqi":{"name":"Ürümqi Tianshan International Airport","iata":"URC","src":"https://en.wikipedia.org/wiki/%C3%9Cr%C3%BCmqi_Tianshan_International_Airport"}};
        const PLANE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>';

        function airportLine(u) {
            const a = CITY_AIRPORTS[u.location];
            if (!a) return '';
            return `<span class="cn-airport">${PLANE}<span><span class="cn-city-label">Nearest intl airport:</span> ${esc(a.name)} (${esc(a.iata)})</span></span>`;
        }

        function initCityFilter() {
            const citySelect = document.getElementById('cityFilter');
            const cities = [...new Set(universities.map(u => u.location))].sort();
            cities.forEach(city => {
                const opt = document.createElement('option');
                opt.value = city;
                opt.textContent = city;
                citySelect.appendChild(opt);
            });
        }

        function kwBadge(u) {
            const k = KW[u.kwStatus] || KW.none;
            let html = `<span class="cn-badge ${k.cls}"><span class="dot" aria-hidden="true"></span>${k.label}</span>`;
            if (u.kwStatus === 'active') html += `<span class="cn-note">${esc(u.kwNote)}</span>`;
            return html;
        }

        function tierBadges(u) {
            let b = '';
            if (u.isC9) b += `<span class="cn-tier t-c9">C9</span>`;
            if (u.is985) b += `<span class="cn-tier t-985">985</span>`;
            if (u.is211) b += `<span class="cn-tier t-211">211</span>`;
            if (u.isDFC) b += `<span class="cn-tier t-dfc">Double First-Class</span>`;
            return `<span class="cn-tiers-list">${b}</span>`;
        }

        // Yearly intake months for international degree students (15 Dec 2026).
        // Data: window.CHINA_INTAKES in china-ratings.js (intake text + source URL per university).
        const INTAKES = (window.CHINA_INTAKES && window.CHINA_INTAKES.universities) || {};
        const CAL = '<span class="cn-intake-ico" aria-hidden="true">🗓</span>';
        function intakeLine(u) {
            const it = INTAKES[u.name];
            if (it && it.verified && it.intakes) {
                const src = it.source ? ` <a class="cn-intake-src" href="${esc(it.source)}" target="_blank" rel="noopener noreferrer" aria-label="Intake source for ${esc(u.name)} (opens in a new tab)">source</a>` : '';
                return `<span class="cn-intake">${CAL}<span><span class="cn-city-label">Intakes:</span> ${esc(it.intakes)}${src}</span></span>`;
            }
            return `<span class="cn-intake cn-intake-unknown">${CAL}<span><span class="cn-city-label">Intakes:</span> Check with university</span></span>`;
        }

        function visitLink(u) {
            return `<a class="cn-visit" href="${esc(u.url)}" target="_blank" rel="noopener noreferrer" aria-label="Visit website of ${esc(u.name)} (opens in a new tab)">Visit Website ${EXT}</a>`;
        }

        // Rank comparison: entries without a rank (rank null) always go last.
        function byRank(a, b) {
            const ar = typeof a.rank === 'number', br = typeof b.rank === 'number';
            if (ar && br) return a.rank - b.rank;
            if (ar) return -1;
            if (br) return 1;
            return 0;
        }

        function rankLabel(u) {
            return typeof u.rank === 'number' ? `#${u.rank}` : '—';
        }


        // ---- Student comfort guide ratings (added 15 Dec 2026) ----
        // Data comes from /assets/js/china-ratings.js (window.CHINA_RATINGS).
        const RATINGS = (window.CHINA_RATINGS && window.CHINA_RATINGS.universities) || {};
        const MILITARY = new Set(['National University of Defense Technology', 'Naval Medical University', 'Air Force Medical University']);
        const MILITARY_NOTE = 'May not admit regular international students — check first.';
        const expandedRatings = new Set();
        const expandedDetails = new Set();
        // One breakpoint source of truth, matching the CSS exactly: desktop/tablet styles start at
        // min-width:761px, so "phone" is simply "not (min-width: 761px)" (covers fractional widths like 760.5px).
        const desktopMQ = window.matchMedia('(min-width: 761px)');
        const phoneMQ = {
            get matches() { return !desktopMQ.matches; },
            addEventListener: (t, f) => desktopMQ.addEventListener ? desktopMQ.addEventListener(t, f) : desktopMQ.addListener(f),
            addListener: f => desktopMQ.addListener(f)
        };
        function updateFilterCount() { if (typeof window.cnUpdateFilterCount === 'function') window.cnUpdateFilterCount(); }

        function ratingOf(u) { return RATINGS[u.name] || null; }

        function fmtStars(v) {
            return (Math.round(v * 10) / 10).toFixed(1);
        }

        // Visual stars (nearest half star) plus the exact value; text equivalent for screen readers.
        function starsHtml(v, small) {
            if (typeof v !== 'number') return `<span class="cn-nr">Not rated</span>`;
            const pct = Math.max(0, Math.min(100, Math.round(v * 2) / 2 / 5 * 100));
            const label = `${fmtStars(v)} out of 5 stars`;
            return `<span class="cn-stars${small ? ' sm' : ''}" role="img" aria-label="${fmtStars(v)} out of 5 stars"><span class="cn-stars-fill" style="width:${pct}%" aria-hidden="true"></span></span><span class="cn-stars-num" aria-hidden="true">${fmtStars(v)}</span>`;
        }

        function tpTag(on) {
            return on ? `<span class="cn-3p" title="Based on a third-party source">3rd-party</span>` : '';
        }

        function hostOf(url) {
            try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return url; }
        }

        function sourceLinks(list) {
            const arr = (list || []).filter(Boolean);
            if (!arr.length) return '';
            return `<span class="cn-ev-src">${arr.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(hostOf(u))}${arr.length > 1 ? ` (${i + 1})` : ''}<span class="sr-only"> (opens in a new tab)</span></a>`).join(' ')}</span>`;
        }

        function deg(t) {
            return typeof t === 'number' ? `${t < 0 ? '−' : ''}${Math.abs(t)} °C` : '';
        }

        function tempText(c) {
            if (!c || typeof c.janMeanC !== 'number') return '';
            return deg(c.janMeanC);
        }

        function criterionRow(label, stars, extra, third, note, sources, more) {
            return `<div class="cn-crit"><span class="cn-crit-k">${label}${extra ? ` <span class="cn-crit-x">${extra}</span>` : ''}</span><span class="cn-crit-v">${starsHtml(stars, true)}${tpTag(third)}</span></div>`;
        }

        function evidenceBlock(r) {
            const c = r.climate, h = r.halal, a = r.accommodation, f = r.facilities;
            const item = (title, body, src) => `<div class="cn-ev"><strong>${title}</strong> ${body}${src}</div>`;
            let clim = '';
            if (c) {
                const bits = [];
                if (typeof c.janMeanC === 'number') bits.push(`January mean ${tempText(c)}`);
                if (typeof c.janLowC === 'number' && typeof c.janHighC === 'number') bits.push(`January low/high ${deg(c.janLowC)} / ${deg(c.janHighC)}`);
                if (typeof c.julHighC === 'number') bits.push(`July average high ${c.julHighC} °C`);
                if (typeof c.monthsBelow0C === 'number') bits.push(`${c.monthsBelow0C} month${c.monthsBelow0C === 1 ? '' : 's'} with mean below 0 °C`);
                clim = item('Climate:', esc(bits.join('; ')) + '.', sourceLinks([c.source]));
            }
            const halal = item('Halal food:', esc(h.note || '') + (h.cityBonus && h.cityNote ? ` ${esc(h.cityNote)} (+1 city bonus, max 5).` : ''), sourceLinks(h.sources));
            const acc = item('Accommodation:', esc(a.note || ''), sourceLinks(a.sources));
            const fac = item('Facilities:', esc(f.note || '') + '. A missing item means “not found in public sources”, not “not available”.', sourceLinks(f.sources));
            return `<div class="cn-evidence">${clim}${halal}${acc}${fac}<p class="cn-ev-disc">Guide ratings based on public information as of Dec 2026; verify with the university before applying.</p></div>`;
        }

        function ratingBlock(u, where) {
            const r = ratingOf(u);
            if (!r) return '';
            const open = expandedRatings.has(u.name);
            const id = `cn-ev-${where}-${esc(u.name).replace(/[^A-Za-z0-9]+/g, '-')}`;
            const overall = typeof r.overall === 'number'
                ? `<span class="cn-ov">${starsHtml(r.overall, false)}</span><span class="cn-based">based on ${r.basedOn} of 4</span>`
                : `<span class="cn-nr">Not rated</span><span class="cn-based">based on ${r.basedOn} of 4</span>`;
            const c = r.climate;
            const rdOpen = expandedDetails.has(u.name);
            return `<div class="cn-rating${where === 'card' ? ' in-card' : ''}">
                <div class="cn-rating-head"><span class="cn-rating-label">Student comfort</span>${overall}</div>
                ${MILITARY.has(u.name) ? `<p class="cn-mil-note">${MILITARY_NOTE}</p>` : ''}
                <details class="cn-rating-more" data-uni="${esc(u.name)}"${rdOpen || !phoneMQ.matches ? ' open' : ''}>
                <summary class="cn-rd-summary">Rating details &amp; evidence</summary>
                <div class="cn-rd-body">
                <div class="cn-crits">
                    ${criterionRow('Climate', c.stars, tempText(c) ? `Jan ${tempText(c)}` : '')}
                    ${criterionRow('Halal food', r.halal.stars, '', r.halal.thirdParty)}
                    ${criterionRow('Accommodation', r.accommodation.stars, '', r.accommodation.thirdParty)}
                    ${criterionRow('Facilities', r.facilities.stars)}
                </div>
                <details class="cn-ev-details" data-uni="${esc(u.name)}"${open ? ' open' : ''}>
                    <summary aria-controls="${id}">Evidence &amp; sources</summary>
                    <div id="${id}">${evidenceBlock(r)}</div>
                </details>
                </div>
                </details>
            </div>`;
        }

        function getFiltered() {
            const searchQuery = document.getElementById('search').value.toLowerCase();
            const selectedCity = document.getElementById('cityFilter').value;
            const selectedKw = document.getElementById('kwFilter').value;
            const sortBy = document.getElementById('sortBy').value;
            const minStarsEl = document.getElementById('minStars');
            const halalEl = document.getElementById('halalFilter');
            const minStars = minStarsEl ? parseFloat(minStarsEl.value) : NaN;
            const halalOnly = halalEl ? halalEl.value === 'yes' : false;

            let filtered = universities.filter(u => {
                const matchesSearch = u.name.toLowerCase().includes(searchQuery);
                const matchesCity = selectedCity === 'ALL' || u.location === selectedCity;
                const matchesKw = selectedKw === 'ALL' || u.kwStatus === selectedKw;

                let matchesTiers = true;
                activeTiers.forEach(tierKey => {
                    if (!u[tierKey]) matchesTiers = false;
                });

                const r = ratingOf(u);
                const matchesMin = isNaN(minStars) || (r && typeof r.overall === 'number' && r.overall >= minStars);
                const matchesHalal = !halalOnly || (r && typeof r.halal.stars === 'number');

                return matchesSearch && matchesCity && matchesKw && matchesTiers && matchesMin && matchesHalal;
            });

            filtered.sort((a, b) => {
                if (sortBy === 'kw-first') {
                    const order = { active: 1, removed: 2, none: 3 };
                    return order[a.kwStatus] - order[b.kwStatus] || byRank(a, b);
                }
                if (sortBy === 'rank-asc') return byRank(a, b) || a.name.localeCompare(b.name);
                if (sortBy === 'comfort-desc') {
                    const ra = ratingOf(a), rb = ratingOf(b);
                    const ao = ra && typeof ra.overall === 'number', bo = rb && typeof rb.overall === 'number';
                    if (ao && bo) return (rb.overall - ra.overall) || ((rb.basedOn || 0) - (ra.basedOn || 0)) || a.name.localeCompare(b.name);
                    if (ao) return -1;
                    if (bo) return 1;
                    return a.name.localeCompare(b.name);
                }
                if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
            });
            return filtered;
        }

        // Phones show the first 20 results, then 20 more per "Load more" tap.
        // Search, filters and sorting always run over all universities first.
        const PAGE = 20;
        let shownLimit = PAGE;

        function renderTable() {
            shownLimit = PAGE;
            renderResults();
        }

        function renderResults() {
            const filtered = getFiltered();
            const tbody = document.getElementById('uniTableBody');
            const cards = document.getElementById('uniCards');
            const noResults = document.getElementById('noResults');
            const count = document.getElementById('cnCount');
            const more = document.getElementById('cnMore');
            const phone = phoneMQ.matches;
            const view = results.getAttribute('data-view') === 'table' ? 'table' : 'cards';
            tbody.innerHTML = '';
            cards.innerHTML = '';

            const visible = phone ? filtered.slice(0, shownLimit) : filtered;
            if (count) {
                const all = filtered.length === universities.length;
                if (visible.length < filtered.length) {
                    // Phones render in pages of 20: say how many are actually on screen.
                    count.textContent = all
                        ? `Showing ${visible.length} of ${universities.length} universities`
                        : `Showing ${visible.length} of ${filtered.length} matches`;
                } else {
                    count.textContent = all
                        ? `Showing all ${universities.length} universities`
                        : `Showing ${filtered.length} of ${universities.length} universities`;
                }
            }
            if (more) {
                const paged = phone && filtered.length > PAGE;
                more.hidden = !paged;
                const btn = document.getElementById('cnLoadMore');
                const note = document.getElementById('cnMoreNote');
                if (btn) {
                    btn.hidden = visible.length >= filtered.length;
                    btn.textContent = `Load more (${Math.min(PAGE, filtered.length - visible.length)} more)`;
                }
                if (note) note.textContent = paged ? `Showing ${visible.length} of ${filtered.length}` : '';
            }

            if (filtered.length === 0) {
                noResults.hidden = false;
                if (more) more.hidden = true;
                updateFilterCount();
                return;
            }
            noResults.hidden = true;

            visible.forEach(u => {
                if (view === 'table') {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                    <td><span class="cn-rank${typeof u.rank === 'number' ? '' : ' cn-rank-none'}"${typeof u.rank === 'number' ? '' : ' aria-label="No rank"'}>${rankLabel(u)}</span></td>
                    <td class="name"><span class="cn-uni-name">${esc(u.name)}</span><span class="city">${PIN}<span class="cn-city-label">City:</span> ${esc(u.location)}</span>${airportLine(u)}</td>
                    <td>${kwBadge(u)}</td>
                    <td>${tierBadges(u)}</td>
                    <td class="cn-rating-cell">${ratingBlock(u, 'row')}</td>
                    <td class="r">${visitLink(u)}${intakeLine(u)}</td>
                `;
                    tbody.appendChild(row);
                    return;
                }

                const card = document.createElement('article');
                card.className = `cn-card ${(KW[u.kwStatus] || KW.none).cls}`;
                card.innerHTML = `
                    <div class="cn-card-top">
                        <div>
                            <h3>${esc(u.name)}</h3>
                            <span class="city">${PIN}<span class="cn-city-label">City:</span> ${esc(u.location)}</span>
                            ${airportLine(u)}
                        </div>
                        <span class="cn-rank${typeof u.rank === 'number' ? '' : ' cn-rank-none'}" title="Rank"${typeof u.rank === 'number' ? '' : ' aria-label="No rank"'}>${rankLabel(u)}</span>
                    </div>
                    <div>${kwBadge(u)}</div>
                    <div>${tierBadges(u)}</div>
                    ${ratingBlock(u, 'card')}
                    <div class="cn-card-foot">${visitLink(u)}${intakeLine(u)}</div>
                `;
                cards.appendChild(card);
            });
            updateFilterCount();
        }

        function setTierButton(btn, on) {
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }

        // Toggle buttons logic
        document.querySelectorAll('.tier-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tier = btn.getAttribute('data-tier');
                if (activeTiers.has(tier)) {
                    activeTiers.delete(tier);
                    setTierButton(btn, false);
                } else {
                    activeTiers.add(tier);
                    setTierButton(btn, true);
                }
                renderTable();
            });
        });

        function clearTiers() {
            activeTiers.clear();
            document.querySelectorAll('.tier-btn').forEach(btn => setTierButton(btn, false));
        }

        // Clear button logic
        document.getElementById('clearTiersBtn').addEventListener('click', () => {
            clearTiers();
            renderTable();
        });

        // Reset all filters (new control)
        const resetAll = document.getElementById('cnResetAll');
        if (resetAll) resetAll.addEventListener('click', () => {
            clearTiers();
            document.getElementById('search').value = '';
            document.getElementById('cityFilter').value = 'ALL';
            document.getElementById('kwFilter').value = 'ALL';
            document.getElementById('sortBy').value = 'name-asc';
            if (document.getElementById('minStars')) document.getElementById('minStars').value = 'ALL';
            if (document.getElementById('halalFilter')) document.getElementById('halalFilter').value = 'ALL';
            renderTable();
        });

        // View switch: table or cards (remembered in this browser)
        const results = document.getElementById('cnResults');
        function viewKey() { return phoneMQ.matches ? 'goinfo-china-view-phone' : 'goinfo-china-view'; }
        function applyView(view, remember) {
            results.setAttribute('data-view', view);
            document.querySelectorAll('.cn-view button').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === view)));
            if (remember) { try { localStorage.setItem(viewKey(), view); } catch (e) {} }
        }
        function defaultView() {
            // Phones: cards by default. Wider screens: table by default. A choice made on the
            // same screen type is remembered (the old shared key is only read on wider screens).
            let v = phoneMQ.matches ? 'cards' : 'table';
            try { const saved = localStorage.getItem(viewKey()); if (saved === 'cards' || saved === 'table') v = saved; } catch (e) {}
            return v;
        }
        document.querySelectorAll('.cn-view button').forEach(b => b.addEventListener('click', () => { applyView(b.getAttribute('data-view'), true); renderResults(); }));
        applyView(defaultView(), false);

        // Summary numbers in the hero, counted from the same data
        document.querySelectorAll('[data-cn-stat]').forEach(el => {
            const k = el.getAttribute('data-cn-stat');
            const n = k === 'total' ? universities.length
                : k === 'cities' ? new Set(universities.map(u => u.location)).size
                : universities.filter(u => u.kwStatus === k).length;
            el.textContent = String(n);
        });

        // Event Listeners
        document.getElementById('search').addEventListener('input', renderTable);
        document.getElementById('cityFilter').addEventListener('change', renderTable);
        document.getElementById('kwFilter').addEventListener('change', renderTable);
        document.getElementById('sortBy').addEventListener('change', renderTable);
        if (document.getElementById('minStars')) document.getElementById('minStars').addEventListener('change', renderTable);
        if (document.getElementById('halalFilter')) document.getElementById('halalFilter').addEventListener('change', renderTable);

        // Remember which "Evidence & sources" panels are open across re-renders.
        document.getElementById('cnResults').addEventListener('toggle', e => {
            const d = e.target;
            if (d instanceof HTMLDetailsElement && d.classList.contains('cn-rating-more')) {
                if (!phoneMQ.matches) return;
                const n2 = d.getAttribute('data-uni');
                if (d.open) expandedDetails.add(n2); else expandedDetails.delete(n2);
                return;
            }
            if (!(d instanceof HTMLDetailsElement) || !d.classList.contains('cn-ev-details')) return;
            const name = d.getAttribute('data-uni');
            if (d.open) expandedRatings.add(name); else expandedRatings.delete(name);
        }, true);

        // Init
        initCityFilter();
        renderTable();
        results.classList.add('cn-anim');

        // ---- Mobile-first controls (15 Dec 2026): sticky search bar, Filters sheet,
        // "Load more", and re-rendering when the screen crosses the phone breakpoint. ----
        (function mobileControls() {
            const panel = document.getElementById('cnFilterPanel');
            const btn = document.getElementById('cnFiltersBtn');
            const backdrop = document.getElementById('cnBackdrop');
            const searchField = document.getElementById('cnSearchField');
            const msearch = document.getElementById('cnMsearch');
            const fields = document.querySelector('.cn-fields');
            const header = document.querySelector('.gn-header');
            const loadMore = document.getElementById('cnLoadMore');
            let lastFocus = null;

            function setHeaderH() {
                if (header) document.documentElement.style.setProperty('--cn-header-h', Math.round(header.getBoundingClientRect().height) + 'px');
            }
            setHeaderH();
            window.addEventListener('resize', setHeaderH);

            // On phones the search box lives in the sticky bar; on wider screens it goes back into the filter panel.
            function placeSearch() {
                if (!searchField || !msearch || !fields) return;
                if (phoneMQ.matches) { if (searchField.parentElement !== msearch) msearch.appendChild(searchField); }
                else if (searchField.parentElement !== fields) fields.insertBefore(searchField, fields.children[1] || null);
            }

            function activeFilterCount() {
                let n = activeTiers.size;
                const v = id => { const el = document.getElementById(id); return el ? el.value : 'ALL'; };
                if (v('kwFilter') !== 'ALL') n++;
                if (v('cityFilter') !== 'ALL') n++;
                if (v('minStars') !== 'ALL') n++;
                if (v('halalFilter') !== 'ALL') n++;
                if (v('sortBy') !== 'name-asc') n++;
                return n;
            }
            window.cnUpdateFilterCount = function () {
                const c = document.getElementById('cnFiltersCount');
                if (!c) return;
                const n = activeFilterCount();
                c.textContent = String(n);
                c.hidden = n === 0;
                if (btn) btn.setAttribute('aria-label', n ? `Filters, ${n} active` : 'Filters');
            };

            function openSheet() {
                if (!panel || !phoneMQ.matches) return;
                lastFocus = document.activeElement;
                panel.classList.add('cn-open');
                panel.setAttribute('role', 'dialog');
                panel.setAttribute('aria-modal', 'true');
                panel.setAttribute('aria-labelledby', 'cn-sheet-title');
                if (backdrop) backdrop.hidden = false;
                document.body.classList.add('cn-sheet-open');
                if (btn) btn.setAttribute('aria-expanded', 'true');
                const close = document.getElementById('cnSheetClose');
                if (close) close.focus();
            }
            function closeSheet(focusResults) {
                if (!panel) return;
                const wasOpen = panel.classList.contains('cn-open');
                panel.classList.remove('cn-open');
                panel.removeAttribute('role');
                panel.removeAttribute('aria-modal');
                panel.removeAttribute('aria-labelledby');
                if (backdrop) backdrop.hidden = true;
                document.body.classList.remove('cn-sheet-open');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (!wasOpen) return;
                if (focusResults) {
                    const r = document.getElementById('cn-results');
                    if (r) { r.setAttribute('tabindex', '-1'); r.focus({ preventScroll: true }); r.scrollIntoView({ block: 'start' }); }
                } else if (lastFocus && lastFocus.focus) {
                    lastFocus.focus({ preventScroll: true });
                }
            }
            if (btn) btn.addEventListener('click', openSheet);
            const closeBtn = document.getElementById('cnSheetClose');
            if (closeBtn) closeBtn.addEventListener('click', () => closeSheet(false));
            if (backdrop) backdrop.addEventListener('click', () => closeSheet(false));
            const applyBtn = document.getElementById('cnSheetApply');
            if (applyBtn) applyBtn.addEventListener('click', () => closeSheet(true));
            const sheetReset = document.getElementById('cnSheetReset');
            if (sheetReset) sheetReset.addEventListener('click', () => { const r = document.getElementById('cnResetAll'); if (r) r.click(); });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && panel && panel.classList.contains('cn-open')) closeSheet(false);
            });
            // Keep Tab focus inside the open sheet.
            document.addEventListener('keydown', e => {
                if (e.key !== 'Tab' || !panel || !panel.classList.contains('cn-open')) return;
                const f = [...panel.querySelectorAll('button,select,input,a[href]')].filter(el => el.offsetParent !== null);
                if (!f.length) return;
                const first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            });

            if (loadMore) loadMore.addEventListener('click', () => {
                const before = phoneMQ.matches && results.getAttribute('data-view') === 'table'
                    ? document.querySelectorAll('#uniTableBody tr').length
                    : document.querySelectorAll('#uniCards .cn-card').length;
                shownLimit += PAGE;
                renderResults();
                const items = results.getAttribute('data-view') === 'table'
                    ? document.querySelectorAll('#uniTableBody tr')
                    : document.querySelectorAll('#uniCards .cn-card');
                const next = items[before];
                if (next) {
                    const focusable = next.querySelector('.cn-uni-name, h3');
                    next.setAttribute('tabindex', '-1');
                    next.focus({ preventScroll: true });
                }
            });

            function onBreakpointChange() {
                closeSheet(false);
                placeSearch();
                applyView(defaultView(), false);
                renderTable();
            }
            if (phoneMQ.addEventListener) phoneMQ.addEventListener('change', onBreakpointChange);
            else if (phoneMQ.addListener) phoneMQ.addListener(onBreakpointChange);

            placeSearch();
            updateFilterCount();
        })();
