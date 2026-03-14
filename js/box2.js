var dom = document.getElementById("box2");
var myChart = echarts.init(dom);
var app = {};
option = null;
var posList = [
    'left', 'right', 'top', 'bottom',
    'inside',
    'insideTop', 'insideLeft', 'insideRight', 'insideBottom',
    'insideTopLeft', 'insideTopRight', 'insideBottomLeft', 'insideBottomRight'
];

app.configParameters = {
    rotate: {
        min: -90,
        max: 90
    },
    align: {
        options: {
            left: 'left',
            center: 'center',
            right: 'right'
        }
    },
    verticalAlign: {
        options: {
            top: 'top',
            middle: 'middle',
            bottom: 'bottom'
        }
    },
    position: {
        options: echarts.util.reduce(posList, function (map, pos) {
            map[pos] = pos;
            return map;
        }, {})
    },
    distance: {
        min: 0,
        max: 100
    }
};

app.config = {
    rotate: 90,
    align: 'left',
    verticalAlign: 'middle',
    position: 'insideBottom',
    distance: 15,
    onChange: function () {
        var labelOption = {
            normal: {
                rotate: app.config.rotate,
                align: app.config.align,
                verticalAlign: app.config.verticalAlign,
                position: app.config.position,
                distance: app.config.distance
            }
        };
    }
};


var labelOption = {
    normal: {
        show: true,
        position: app.config.position,
        distance: app.config.distance,
        align: app.config.align,
        verticalAlign: app.config.verticalAlign,
        rotate: app.config.rotate,
        formatter: '{c}  {name|{a}}',
        fontSize: 10,
        rich: {
            name: {
                textBorderColor: '#fff'
            }
        }
    }
};

option = {
    color: [
        "#ff6600",
    "#00cc66",
    "#9933ff",
    "#0099ff",
    "#ff0099",
    "#33ccff",
    "#ffcc00",
    "#00ff33",
    "#cc00ff",
    "#66ff00",
    "#ff3366"],
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        }
    },
    
    legend: {
    	textStyle:{//图例文字的样式
                color:'#dbdbdb',
                fontSize:10
           },
        data: [ "越秀区",
            "荔湾区",
            "海珠区",
            "天河区",
            "白云区",
            "黄埔区",
            "番禺区",
            "花都区",
            "南沙区",
            "从化区",
            "增城区"]
    },
    textStyle:{//图例文字的样式
                color:'#dbdbdb',
                fontSize:10
           },
    calculable: true,
    xAxis: [
        {
            type: 'category',
            axisTick: {show: false},
            data: ['2014', '2015', '2016', '2017', '2018']
        }
    ],
    yAxis: [
        {
            type: 'value'
        }
    ],
    series: [
        {
            name: '越秀区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [380, 220, 280, 310, 360]
        },
        {
            name: '荔湾区',
            type: 'bar',
            label: labelOption,
            data: [250, 190, 210, 270, 330]
        },
        {
            name: '海珠区',
            type: 'bar',
            label: labelOption,
            data: [180, 260, 230, 170, 220]
        },
        {
            name: '天河区',
            type: 'bar',
            label: labelOption,
            data: [120, 90, 130, 110, 50]
        },
        {
            name: '白云区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [250, 320, 380, 360, 420]
        },
        {
            name: '黄埔区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [490, 341, 310, 360, 60]
        },
        {
            name: '番禺区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [100, 300, 230, 270, 500]
        },
        {
            name: '花都区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [150, 570, 330, 200, 650]
        },
        {
            name: '南沙区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [80, 360, 33, 360, 40]
        },
        {
            name: '从化区',
            type: 'bar',
            barGap: 0,
            label: labelOption,
            data: [260, 130, 370, 60, 256]
        },
        {
            name: '增城区',
            type: 'bar',
            label: labelOption,
            data: [250, 210, 220, 260, 320]
        }
    ]
};;
if (option && typeof option === "object") {
    myChart.setOption(option, true);
}