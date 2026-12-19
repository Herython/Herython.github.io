export const sections=[
 {id:'engineering',en:'Engineering',title:'工程',icon:'⌘',desc:'系统、代码与技术原理。'},
 {id:'lab',en:'Lab',title:'实验室',icon:'✳',desc:'把想法做成真正可交互的作品。'},
 {id:'world',en:'World',title:'世界',icon:'◎',desc:'旅行、城市与更广阔的视野。'},
 {id:'journal',en:'Journal',title:'手记',icon:'↳',desc:'保存那些值得重读的日常。'},
 {id:'now',en:'Now',title:'当下',icon:'◷',desc:'最近想关注的事情与方向。'},
 {id:'about',en:'About',title:'关于',icon:'H.',desc:'认识 Herython 与这个空间。'}
];
export const articles=[
 {slug:'network-boundaries',category:'网络基础',read:'约 3 分钟',title:'一个 IP 地址，如何找到它的网络？',summary:'从地址与子网掩码的按位运算出发，理解网络地址、广播地址与 CIDR。',content:`<h2>1. IP 地址首先是一个数字</h2><p>IPv4 地址是一个 32 位整数。我们通常用四个十进制数表示它，例如 192.168.1.42。</p><div class="code-example"><code>192.168.1.42<br>11000000 10101000 00000001 00101010</code></div><h2>2. 掩码把地址划成两部分</h2><p>在 CIDR /24 中，前 24 位是网络前缀，后 8 位是主机部分。子网掩码对应 255.255.255.0。</p><div class="code-example"><code>IP: &nbsp;&nbsp; 192.168.1.42<br>Mask: 255.255.255.0<br>AND: &nbsp;192.168.1.0</code></div><p>对 IP 和掩码执行按位 AND，结果就是网络地址。把所有主机位设为 1，得到该前缀的最高地址；常规 IPv4 子网中它是定向广播地址。</p><h2>3. 改变前缀，就是改变网络边界</h2><p>从 /24 改为 /26，主机位从 8 位减少到 6 位，地址块数量从 256 减少为 64。常规子网扣除网络地址和广播地址后有 62 个可用主机地址，但 /31 点对点链路和 /32 主机路由有特殊规则。</p><p><a class="text-link" href="/lab/#subnet">在子网探索器里改变前缀，验证你的理解 ↗</a></p>`},
 {slug:'rust-ownership',category:'Rust',read:'约 3 分钟',title:'为什么 Rust 在编译时检查所有权？',summary:'从一个 String 变量如何持有堆内存开始，理解所有权移动与借用规则。',content:`<h2>1. 所有权决定谁负责释放资源</h2><p>当一个 String 离开有效作用域时，Rust 通常会通过 Drop 释放其分配的资源。编译器必须保证同一资源不会被重复释放，也不会在释放后继续访问。</p><div class="code-example"><code>let a = String::from("hello");<br>let b = a; // 所有权移动<br>// println!("{a}"); // 无法再使用 a</code></div><h2>2. 借用不是移动</h2><p>用 &amp;a 借用时，a 仍是所有者。共享借用期间可同时存在多个不可变引用，但不能同时存在会冲突的独占借用。</p><div class="code-example"><code>let mut a = String::from("hello");<br>let r = &amp;a;<br>println!("{r}");<br>let m = &amp;mut a;<br>m.push('!');</code></div><p>这里共享引用最后一次使用后，借用可随非词法生命周期分析结束，因此后续的可变借用合法。</p><h2>3. 用状态理解规则</h2><p>先判断当前有没有活跃借用，再判断新的操作是否冲突。这个模型能帮助建立直觉，但不能代替编译器对实际控制流和生命周期的检查。</p><p><a class="text-link" href="/lab/#ownership">用所有权状态机尝试各种操作 ↗</a></p>`}
];
export const cities=[
 {name:'武汉',en:'Wuhan',lat:30.5928,lon:114.3055,description:'长江与汉江交汇的城市，从水岸、街巷与日常生活认识城市的尺度。'},
 {name:'悉尼',en:'Sydney',lat:-33.8688,lon:151.2093,description:'海港、海岸与多元街区，适合从步行路线观察城市与海洋的关系。'},
 {name:'墨尔本',en:'Melbourne',lat:-37.8136,lon:144.9631,description:'巷道、建筑与公共交通，在城市的细节中寻找适合慢慢探索的地方。'},
 {name:'冲绳',en:'Okinawa',lat:26.2124,lon:127.6809,description:'以那霸坐标作为群岛探索的起点，关注岛屿地理、海岸与地方文化。'}
];
