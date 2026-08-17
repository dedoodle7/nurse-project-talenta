const units = [
  {name:"ICU", staff:9, required:12, patients:25, workload:92, status:"OVERLOAD"},
  {name:"Rawat Inap A", staff:18, required:18, patients:42, workload:71, status:"NORMAL"},
  {name:"Rawat Inap B", staff:16, required:20, patients:48, workload:86, status:"OVERLOAD"},
  {name:"Rawat Inap C", staff:20, required:17, patients:39, workload:55, status:"SURPLUS"},
  {name:"NICU", staff:11, required:12, patients:18, workload:82, status:"OVERLOAD"},
  {name:"Poliklinik", staff:14, required:12, patients:31, workload:48, status:"SURPLUS"},
  {name:"IGD", staff:22, required:22, patients:51, workload:74, status:"NORMAL"},
  {name:"Bedah", staff:18, required:17, patients:33, workload:63, status:"NORMAL"},
  {name:"Anak", staff:12, required:12, patients:24, workload:60, status:"NORMAL"}
];

const candidates = [
  {name:"Perawat A", meta:"PK III · ICU Certified · ACLS · Available", score:94},
  {name:"Perawat B", meta:"PK III · ICU Certified · ACLS · Available", score:91},
  {name:"Perawat C", meta:"PK IV · ICU Certified · Available", score:87},
  {name:"Perawat D", meta:"PK III · ACLS · Available", score:72},
  {name:"Perawat E", meta:"PK II · Available", score:61}
];

const recommendations = [
  {name:"Perawat A", from:"Rawat Inap C", to:"ICU", score:94, reason:"PK III + ICU Certified + ACLS + available shift"},
  {name:"Perawat B", from:"Rawat Inap C", to:"ICU", score:91, reason:"PK III + ICU Certified + ACLS + available shift"},
  {name:"Perawat C", from:"Bedah", to:"ICU", score:87, reason:"PK IV + ICU Certified + available shift"}
];

const forecast = [25,27,26,29,31,33,35];
