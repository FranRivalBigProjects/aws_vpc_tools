function calc(){
let cidr=parseFloat(document.getElementById('a').value)||0;
let subnets=parseFloat(document.getElementById('b').value)||0;
let traffic=parseFloat(document.getElementById('c').value)||0;

// simplified calculations
let totalIPs = Math.pow(2, (32 - cidr));
let ipsPerSubnet = subnets > 0 ? totalIPs / subnets : 0;
let natCost = traffic * 0.045;

let level = totalIPs < 256 ? "Small network ✅" :
            totalIPs < 65536 ? "Medium network ⚖️" :
            "Large network 🚀";

let insights = "";
if(subnets > 10) insights += "High subnet count. Review architecture.<br>";
if(traffic > 1000) insights += "High NAT traffic cost. Optimize routing.<br>";
if(cidr < 20) insights += "Very large CIDR. Plan IP allocation carefully.<br>";

document.getElementById('result').innerHTML =
"Total IPs: " + totalIPs + "<br><br>" +
"IPs per Subnet: " + ipsPerSubnet.toFixed(0) + "<br><br>" +
"NAT Cost: $" + natCost.toFixed(2) + "<br><br>" +
level + "<br><br>" + insights;
}
