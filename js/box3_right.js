var dom = document.getElementById("box3_right");
var myChart = echarts.init(dom);
var app = {};
option = null;

var dataCount = 11; // 改为11以匹配广州的11个区
var data = generateData(dataCount);

option = {
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'cross',
            label: {
                backgroundColor: '#6a7985'
            }
        }
    },
    legend: {
        textStyle: {//图例文字的样式
            color: '#fff',
            fontSize: 12
        },
        data: ['天河区', '越秀区', '海珠区', '白云区', '花都区', '黄埔区', '南沙区', '番禺区', '从化区', '增城区', '荔湾区'] // 广州的11个区
    },
    toolbox: {
        feature: {
            saveAsImage: {}
        }
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
    },
    textStyle: {//图例文字的样式
        color: '#fff',
        fontSize: 12
    },
    xAxis: [
        {
            type: 'category',
            boundaryGap: false,
            data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] // 恢复为一周的星期
        }
    ],
    yAxis: [
        {
            type: 'value'
        }
    ],
    series: [
        {
            name: '天河区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[0]
        },
        {
            name: '越秀区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[1]
        },
        {
            name: '海珠区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[2]
        },
        {
            name: '白云区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[3]
        },
        {
            name: '花都区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[4]
        },
        {
            name: '黄埔区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[5]
        },
        {
            name: '南沙区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[6]
        },
        {
            name: '番禺区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[7]
        },
        {
            name: '从化区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[8]
        },
        {
            name: '增城区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[9]
        },
        {
            name: '荔湾区',
            type: 'line',
            stack: '总量',
            areaStyle: {},
            data: data.valueData[10]
        }
    ]
};

function generateData(count) {
    var valueData = [];

    for (var i = 0; i < count; i++) {
        var seriesData = [];
        for (var j = 0; j < 7; j++) { // 每个区的数据为一周的数据
            seriesData.push(Math.floor(Math.random() * 300) + 100); // 生成100-399之间的随机数
        }
        valueData.push(seriesData);
    }

    return {
        valueData: valueData
    };
}

if (option && typeof option === "object") {
    myChart.setOption(option, true);
}
