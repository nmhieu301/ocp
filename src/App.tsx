import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  Cpu, 
  Terminal, 
  Award, 
  RotateCcw, 
  Search, 
  Copy, 
  Check, 
  Database, 
  ChevronRight, 
  Loader2 
} from 'lucide-react';
import { supabase } from './supabase';

// === DỮ LIỆU TÀI LIỆU KỸ THUẬT (DOCUMENTATION DATA) ===
const DOCS_DATA = [
  {
    id: 'intro-openshift',
    category: 'Cơ bản về OpenShift',
    title: 'OpenShift là gì?',
    summary: 'Tổng quan về nền tảng Kubernetes doanh nghiệp của Red Hat và sự khác biệt với K8s tiêu chuẩn.',
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-red-500 border-b border-slate-800 pb-2">Tổng quan về Red Hat OpenShift</h3>
        <p className="text-slate-300 leading-relaxed">
          <strong>Red Hat OpenShift</strong> là một nền tảng ứng dụng lai (Hybrid Cloud Application Platform) được xây dựng trên lõi là <strong>Kubernetes (K8s)</strong>. Nó cung cấp một giải pháp đóng gói hoàn chỉnh, sẵn sàng cho doanh nghiệp, tích hợp cả hệ điều hành (Red Hat Enterprise Linux CoreOS - RHCOS), giám sát, bảo mật, mạng, registry lưu trữ và các công cụ phát triển phần mềm (Developer Console, Pipelines, GitOps).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 hover:border-red-500/50 transition-all">
            <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span> Kubernetes Tiêu chuẩn
            </h4>
            <ul className="text-sm text-slate-400 space-y-2 list-disc pl-4">
              <li>Chỉ cung cấp công cụ điều phối (Orchestration Engine).</li>
              <li>Tự cài đặt, cấu hình mạng (CNI), lưu trữ (CSI), ingress, giám sát.</li>
              <li>Quản lý vòng đời thủ công hoặc tự viết script.</li>
              <li>Hệ điều hành do người dùng tự chọn và quản lý.</li>
            </ul>
          </div>
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 hover:border-red-500/50 transition-all">
            <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> Red Hat OpenShift
            </h4>
            <ul className="text-sm text-slate-400 space-y-2 list-disc pl-4">
              <li>Giải pháp trọn gói ("Battery Included").</li>
              <li>Tích hợp sẵn OVN-Kubernetes, Ingress Controller, Prometheus/Grafana, Quay Registry.</li>
              <li>Cập nhật One-click thông qua hệ thống Operators mạnh mẽ.</li>
              <li>Sử dụng RHCOS chuyên biệt, bảo mật cao, tự động cập nhật đồng bộ.</li>
            </ul>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">Các thành phần cốt lõi độc quyền</h3>
        <div className="space-y-4">
          <div className="border-l-4 border-red-500 pl-4 py-1">
            <h5 className="font-semibold text-white">RHCOS (Red Hat Enterprise Linux CoreOS)</h5>
            <p className="text-sm text-slate-400">Hệ điều hành tối giản, immutable (không thể thay đổi trực tiếp), được thiết kế riêng để chạy container và được quản lý hoàn toàn bởi Machine Config Operator.</p>
          </div>
          <div className="border-l-4 border-red-500 pl-4 py-1">
            <h5 className="font-semibold text-white">Operators & Operator Lifecycle Manager (OLM)</h5>
            <p className="text-sm text-slate-400">Mô hình hóa tri thức của con người về quản lý ứng dụng thành code. Giúp cài đặt, cập nhật, sao lưu các thành phần nền tảng tự động hoàn toàn.</p>
          </div>
          <div className="border-l-4 border-red-500 pl-4 py-1">
            <h5 className="font-semibold text-white">OpenShift GitOps & Pipelines</h5>
            <p className="text-sm text-slate-400">Tích hợp sẵn ArgoCD và Tekton giúp triển khai mô hình phân phối liên tục (CI/CD) chuẩn Cloud Native ngay từ giao diện điều khiển.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'baremetal-concepts',
    category: 'OpenShift BareMetal',
    title: 'Kiến trúc BareMetal chuyên sâu',
    summary: 'Tìm hiểu tại sao triển khai OpenShift trực tiếp trên máy chủ vật lý lại mang lại hiệu năng tối đa và tính năng Metal3.',
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-red-500 border-b border-slate-800 pb-2">Tại sao lại chọn BareMetal?</h3>
        <p className="text-slate-300 leading-relaxed">
          Mặc dù chạy OpenShift trên ảo hóa (VMware vSphere, OpenStack, AWS, Azure) rất phổ biến, việc chạy trực tiếp trên <strong>máy chủ vật lý (Bare Metal)</strong> đem lại những lợi ích vượt trội về mặt kỹ thuật cho các ứng dụng yêu cầu tài nguyên cao như AI/ML, cơ sở dữ liệu lớn, viễn thông (5G Core/vRAN).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
          <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
            <div className="text-red-500 text-3xl mb-2">⚡</div>
            <h4 className="text-white font-semibold mb-1">Hiệu năng tối đa</h4>
            <p className="text-xs text-slate-400">Loại bỏ lớp hypervisor giúp giảm thiểu độ trễ CPU/RAM, truy cập trực tiếp phần cứng lưu trữ và mạng tốc độ cao (SR-IOV, DPDK).</p>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
            <div className="text-red-500 text-3xl mb-2">💾</div>
            <h4 className="text-white font-semibold mb-1">Tối ưu hóa Chi phí</h4>
            <p className="text-xs text-slate-400">Không tốn phí bản quyền cho các lớp ảo hóa trung gian như VMware ESXi, đơn giản hóa việc quản lý phần cứng vật lý.</p>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
            <div className="text-red-500 text-3xl mb-2">🤖</div>
            <h4 className="text-white font-semibold mb-1">Tích hợp AI & GPU</h4>
            <p className="text-xs text-slate-400">Kết nối trực tiếp vGPU hoặc GPU vật lý (NVIDIA A100/H100) thông qua GPU Operator mà không bị suy hao hiệu năng do ảo hóa.</p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">Metal3: Trái tim của OpenShift BareMetal</h3>
        <p className="text-slate-300">
          Trong môi trường cloud, Kubernetes có thể dễ dàng yêu cầu nhà cung cấp tạo thêm máy ảo mới. Trên BareMetal, OpenShift đạt được khả năng tương tự nhờ dự án mã nguồn mở <strong>Metal3-io</strong> tích hợp sâu.
        </p>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 font-mono text-sm space-y-4">
          <div className="text-green-400">// Luồng hoạt động của Metal3 (Baremetal Operator)</div>
          <div className="flex flex-col gap-2 text-slate-300">
            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">1</span>
              <span>Định nghĩa phần cứng thông qua Custom Resource `BareMetalHost` (BMH) chứa thông tin quản trị ngoài băng (IPMI/iDRAC).</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">2</span>
              <span>Ironic Service (nằm trong OpenShift) khởi động máy chủ bằng PXE/vMedia và nạp đĩa RAM cứu hộ (IPA - Ironic Python Agent).</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">3</span>
              <span>Kiểm tra phần cứng (Hardware Inspection), cấu hình RAID/BIOS nếu cần, sau đó ghi trực tiếp OS Image (RHCOS) vào ổ đĩa.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">4</span>
              <span>Máy chủ khởi động lại vào hệ điều hành mới và tự động join vào cụm OpenShift như một Node mới.</span>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'deployment-ipi-upi',
    category: 'Phương thức Triển khai',
    title: 'IPI vs UPI: Lựa chọn mô hình cài đặt',
    summary: 'So sánh chi tiết hai phương pháp cài đặt chính: Installer-Provisioned Infrastructure (IPI) và User-Provisioned Infrastructure (UPI).',
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-red-500 border-b border-slate-800 pb-2">Phân biệt IPI và UPI trên BareMetal</h3>
        <p className="text-slate-300">
          Tùy thuộc vào mức độ kiểm soát hạ tầng mạng và phần cứng hiện tại của trung tâm dữ liệu, bạn cần đưa ra quyết định lựa chọn mô hình cài đặt phù hợp.
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-white bg-slate-900/40">
                <th className="p-3 font-semibold text-sm">Tiêu chí đánh giá</th>
                <th className="p-3 font-semibold text-sm text-red-400">IPI (Installer-Provisioned)</th>
                <th className="p-3 font-semibold text-sm text-blue-400">UPI (User-Provisioned)</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 text-sm divide-y divide-slate-800">
              <tr>
                <td className="p-3 font-medium text-white">Mức độ tự động hóa</td>
                <td className="p-3 text-emerald-400">Cực kỳ cao (Full Automation)</td>
                <td className="p-3 text-amber-400">Thủ công / Bán tự động (Custom Automation)</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-white">Yêu cầu quản trị máy chủ</td>
                <td className="p-3">Bắt buộc phải có kết nối IPMI / iDRAC / iLO</td>
                <td className="p-3">Không bắt buộc, chỉ cần điều khiển nguồn điện thủ công/PXE</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-white">Quản lý vòng đời Node</td>
                <td className="p-3 text-emerald-400">Tự động scale-up, scale-down qua Machine API</td>
                <td className="p-3">Người dùng tự chuẩn bị máy chủ mới và join thủ công</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-white">Yêu cầu Hạ tầng Mạng</td>
                <td className="p-3">Phải thiết lập 2 mạng: Provisioning network & Baremetal network</td>
                <td className="p-3">Linh hoạt, cấu hình trực tiếp theo topo mạng hiện tại của DN</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-white">Thích hợp cho</td>
                <td className="p-3">Cụm máy chủ đồng nhất, hỗ trợ tốt quản trị ngoài băng (BMC)</td>
                <td className="p-3">Môi trường mạng bảo mật cao, nhiều thiết bị cũ, topo phức tạp</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">Lựa chọn số 3: Assisted Installer (Khuyên dùng cho On-Premise)</h3>
        <p className="text-slate-300">
          Red Hat đã ra mắt một giải pháp lai cực kỳ trực quan có tên là <strong>Assisted Installer</strong>. Nó kết hợp tính đơn giản của IPI và tính linh hoạt của UPI:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-400 text-sm">
          <li>Bạn truy cập console.redhat.com, tạo một cluster mới và tải về một file ISO Boot tối giản.</li>
          <li>Gắn file ISO này vào các máy chủ vật lý (thông qua USB, PXE, hoặc vMedia). Khi khởi động, các máy chủ tự động kết nối về SaaS Portal của Red Hat để báo cáo tình trạng phần cứng.</li>
          <li>Bạn cấu hình mạng, IP tĩnh, vai trò (Control Plane/Worker) trực tiếp trên giao diện web SaaS trực quan của Red Hat.</li>
          <li>Quá trình cài đặt diễn ra hoàn toàn tự động, sau đó bàn giao cụm độc lập hoàn toàn cho bạn quản lý (không phụ thuộc vào cloud của Red Hat nữa).</li>
        </ul>
      </div>
    )
  },
  {
    id: 'networking-storage',
    category: 'Mạng & Lưu trữ',
    title: 'Cấu hình Mạng Chuyên sâu & Storage trên BareMetal',
    summary: 'Chi tiết về CNI OVN-Kubernetes, Multus, SR-IOV và giải pháp lưu trữ chuyên sâu ODF (Red Hat OpenShift Data Foundation).',
    content: (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-red-500 border-b border-slate-800 pb-2">Kiến trúc mạng nâng cao trên BareMetal</h3>
        <p className="text-slate-300">
          Trong môi trường Baremetal, việc kết nối mạng không đơn thuần là giao tiếp giữa các pod. Các ứng dụng viễn thông hoặc phân tích dữ liệu yêu cầu các tính năng hiệu năng mạng cực cao.
        </p>

        <div className="space-y-4">
          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-500 text-xs rounded font-mono">Multus CNI</span>
              Kết nối đa mạng cho Pod
            </h4>
            <p className="text-sm text-slate-400">
              Mặc định, mỗi Pod chỉ có duy nhất một interface mạng chính để giao tiếp trong cụm Kubernetes. Với Multus CNI, Pod của bạn có thể gắn thêm 2, 3 hoặc nhiều interface mạng khác nhau kết nối trực tiếp vào các VLAN vật lý trong doanh nghiệp của bạn.
            </p>
          </div>

          <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-red-500 text-xs rounded font-mono">SR-IOV Operator</span>
              Tăng tốc phần cứng trực tiếp
            </h4>
            <p className="text-sm text-slate-400">
              Chia nhỏ một card mạng vật lý (Physical Function - PF) hiệu năng cao thành nhiều card mạng ảo (Virtual Functions - VF). Pod có thể map trực tiếp một VF này vào bên trong container của mình, bỏ qua hoàn toàn nhân Linux để đạt băng thông cực đại và độ trễ dưới micro giây.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">Lưu trữ: Red Hat OpenShift Data Foundation (ODF)</h3>
        <p className="text-slate-300">
          Khi chạy trên BareMetal, không có các đĩa EBS (AWS) hay Persistent Disk (GCP) sẵn có. Giải pháp tối ưu nhất là sử dụng chính đĩa cứng vật lý (SSD/NVMe) của các máy chủ và liên kết chúng lại thành một cụm lưu trữ phân tán siêu hội tụ (Hyper-converged storage) bằng <strong>ODF (dựa trên Ceph)</strong>.
        </p>

        <div className="border border-slate-800 rounded-xl overflow-hidden">
          <div className="bg-slate-900 p-3 font-semibold text-white text-sm border-b border-slate-800 flex justify-between items-center">
            <span>Mô hình lưu trữ ODF trên Baremetal Nodes</span>
            <span className="text-xs text-red-400">Ceph-based Software Defined Storage</span>
          </div>
          <div className="p-4 bg-slate-950/60 text-sm space-y-3">
            <p className="text-slate-300">Mỗi máy chủ Worker Baremetal sẽ cắm từ 2 đến nhiều ổ cứng NVMe chuyên dụng cho lưu trữ.</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <div className="font-bold text-white">Worker Node 1</div>
                <div className="text-xs text-slate-500">Local OSD (NVMe)</div>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <div className="font-bold text-white">Worker Node 2</div>
                <div className="text-xs text-slate-500">Local OSD (NVMe)</div>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <div className="font-bold text-white">Worker Node 3</div>
                <div className="text-xs text-slate-500">Local OSD (NVMe)</div>
              </div>
            </div>
            <div className="bg-red-500/10 text-red-400 p-3 rounded text-xs border border-red-500/20">
              <strong>Ưu điểm vượt trội:</strong> Cung cấp đồng thời cả Block Storage (RWO), Shared File Storage (RWX) cho các ứng dụng Stateful lớn mà không phụ thuộc vào thiết bị SAN/NAS đắt đỏ bên ngoài.
            </div>
          </div>
        </div>
      </div>
    )
  }
];

// === DỮ LIỆU COMMANDS VÀ CONFIG MẪU ===
const COMMANDS_DATA = [
  {
    category: "Kiểm tra Cụm & Cluster Operators",
    items: [
      { cmd: "oc get nodes", desc: "Liệt kê toàn bộ các máy chủ (Nodes) trong cụm kèm trạng thái và phiên bản." },
      { cmd: "oc get co", desc: "Xem trạng thái hoạt động của toàn bộ Cluster Operators nền tảng." },
      { cmd: "oc get clusterversion", desc: "Hiển thị phiên bản hiện tại của OpenShift và trạng thái cập nhật." },
      { cmd: "oc get mcp", desc: "Kiểm tra Machine Config Pools (trạng thái cấu hình của Master/Worker nodes)." }
    ]
  },
  {
    category: "Vận hành và Debug BareMetal (Metal3)",
    items: [
      { cmd: "oc get bmh -n openshift-machine-api", desc: "Xem danh sách các máy chủ vật lý đang được quản lý bởi Metal3 Operator." },
      { cmd: "oc describe bmh <node-name> -n openshift-machine-api", desc: "Xem chi tiết thông tin phần cứng vật lý, IPMI, MAC và trạng thái provision." },
      { cmd: "oc get machines -n openshift-machine-api", desc: "Kiểm tra các máy ảo/máy vật lý tương ứng được map từ Machine API." }
    ]
  },
  {
    category: "Log và Debug sâu",
    items: [
      { cmd: "oc adm node-logs <node-name> -u kubelet", desc: "Đọc log dịch vụ kubelet trực tiếp từ một node cụ thể không cần SSH." },
      { cmd: "oc debug node/<node-name>", desc: "Tạo một container debug đặc quyền trực tiếp trên hệ điều hành RHCOS của node được chọn." }
    ]
  }
];

const INSTALL_CONFIG_YAML = `apiVersion: v1
baseDomain: example.com
metadata:
  name: ocp-baremetal
compute:
- name: worker
  replicas: 3 # Số lượng node worker ban đầu
controlPlane:
  name: master
  replicas: 3 # Khuyên dùng 3 node master vật lý để đảm bảo High Availability
platform:
  baremetal:
    apiVIPs:
    - 192.168.10.10 # VIP cho API OpenShift
    ingressVIPs:
    - 192.168.10.11 # VIP cho các ứng dụng Ingress/Route
    provisioningNetworkCIDR: 172.22.0.0/24 # Mạng riêng dùng để flash OS (PXE)
    hosts:
      - name: master-0
        role: master
        bmc:
          address: ipmi://192.168.10.100
          username: admin
          password: SecretPassword
        bootMACAddress: 00:1a:4a:16:01:50
        rootDeviceHints:
          deviceName: /dev/nvme0n1
pullSecret: '{"auths":{"cloud.openshift.com":...}}' # Lấy từ Red Hat Hybrid Cloud Console
sshKey: 'ssh-ed25519 AAAA...'`;

// === DỮ LIỆU CÂU HỎI TRẮC NGHIỆM (QUIZ) ===
const QUIZ_QUESTIONS = [
  {
    question: "Metal3 trong kiến trúc OpenShift BareMetal đóng vai trò cốt lõi nào?",
    options: [
      "Quản lý lưu trữ phân tán cho các pods bằng Ceph.",
      "Cung cấp khả năng quản lý và tự động hóa vòng đời máy chủ vật lý (BareMetalHost) thông qua API ngoài băng (BMC/IPMI/iDRAC).",
      "Mã hóa lưu lượng mạng giữa các Node trong cụm.",
      "Hỗ trợ phân bổ tải Ingress Router cho cụm Master."
    ],
    answer: 1,
    explanation: "Metal3 sử dụng Ironic để quản trị ngoài băng (BMC), tự động hóa việc khởi động PXE, flash hệ điều hành RHCOS lên đĩa cứng vật lý và kết nối máy chủ vào cụm hoàn toàn tự động."
  },
  {
    question: "Điểm khác biệt chính về hệ điều hành của OpenShift Node so với Kubernetes thông thường là gì?",
    options: [
      "OpenShift sử dụng Windows Server làm mặc định.",
      "OpenShift bắt buộc sử dụng Red Hat Enterprise Linux CoreOS (RHCOS) - hệ điều hành dạng 'immutable' tối giản, quản lý tập trung bởi Operator.",
      "Người dùng có thể cài bất cứ OS nào và tự quản lý cập nhật thủ công.",
      "OpenShift không chạy trên hệ điều hành mà chạy trực tiếp trên firmware của chip xử lý."
    ],
    answer: 1,
    explanation: "RHCOS là nền tảng hệ điều hành bất biến (immutable), tối giản và được kiểm soát, nâng cấp đồng bộ bởi Machine Config Operator (MCO) của cụm OpenShift."
  },
  {
    question: "Phương pháp cài đặt nào của OpenShift BareMetal yêu cầu cấu hình thủ công PXE, DHCP, DNS và tự tạo hạ tầng mạng riêng của doanh nghiệp?",
    options: [
      "IPI (Installer-Provisioned Infrastructure)",
      "Assisted Installer SaaS",
      "UPI (User-Provisioned Infrastructure)",
      "Cả 3 phương pháp trên"
    ],
    answer: 2,
    explanation: "UPI (User-Provisioned Infrastructure) đặt toàn bộ gánh nặng chuẩn bị hạ tầng (mạng, DNS, DHCP, TFTP/PXE boot) lên vai quản trị viên hệ thống để đổi lấy khả năng tùy biến mạng cực cao."
  },
  {
    question: "CNI nào cho phép Pod trong OpenShift kết nối trực tiếp với nhiều mạng (VLAN) vật lý khác nhau cùng một lúc?",
    options: [
      "Flannel CNI",
      "Multus CNI kết hợp OVN-Kubernetes / SR-IOV",
      "Calico CNI",
      "Kube-Proxy"
    ],
    answer: 1,
    explanation: "Multus CNI là 'CNI đa mạng' cho phép một Pod định nghĩa và đính kèm nhiều Card mạng ảo/vật lý khác nhau để phục vụ các yêu cầu định tuyến mạng doanh nghiệp phức tạp."
  }
];

// Node details cho Kiến trúc Baremetal
const NODE_DETAILS = {
  provisioner: {
    title: "Provisioner Node (Bootstrap/Helper)",
    role: "Nút mồi (Bootstrap Node)",
    hardware: "Máy chủ vật lý nhỏ hoặc Máy ảo tạm thời",
    description: "Thực hiện nhiệm vụ dẫn dắt cụm. Chứa các dịch vụ Ironic, HTTP Server cung cấp đĩa RHCOS để mồi các máy chủ Control Plane ban đầu. Sau khi cụm Master lên thành công, Node này có thể được tắt đi hoặc tái cấu hình.",
    ips: ["172.22.0.3 (Provisioning IP)", "192.168.10.12 (Management IP)"]
  },
  master: {
    title: "Control Plane (Master Nodes)",
    role: "Quản trị & Điều khiển Cụm (High Availability - HA)",
    hardware: "Tối thiểu 3x Máy chủ vật lý cấu hình cao",
    description: "Chạy các thành phần điều khiển tối quan trọng như etcd (Cơ sở dữ liệu lưu trạng thái cụm), Kubernetes API Server, Controller Manager, Scheduler. Chạy trực tiếp trên RHCOS và tự động kiểm soát cấu hình lẫn nhau.",
    ips: ["192.168.10.15 - .17", "192.168.10.10 (API VIP)"]
  },
  worker: {
    title: "Compute Nodes (Worker Nodes)",
    role: "Thực thi tải ứng dụng (Workloads)",
    hardware: "Số lượng không giới hạn, máy chủ cấu hình GPU/NVMe lớn",
    description: "Nơi chạy các Pod ứng dụng thực tế của bạn. Có thể được phân nhóm thành các cụm hạ tầng chuyên dụng (Infra nodes) để chứa Router/Ingress, hoặc GPU nodes chuyên dụng cho học máy AI/ML.",
    ips: ["192.168.10.20 - .30", "192.168.10.11 (Ingress VIP)"]
  },
  bmc: {
    title: "BMC / IPMI Out-of-Band Management",
    role: "Quản trị phần cứng ngoài băng",
    hardware: "iDRAC (Dell), iLO (HPE), IPMI tiêu chuẩn",
    description: "Cổng quản trị phần cứng độc lập với hệ điều hành. Metal3 Operator sử dụng giao thức IPMI/Redfish này để khởi động máy chủ từ xa, ra lệnh bật/tắt nguồn và gán thiết bị khởi động ảo (vMedia/PXE).",
    ips: ["Mạng quản trị riêng biệt bảo mật (OOB)"]
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('docs'); // docs, visualizer, commands, quiz
  const [selectedDocId, setSelectedDocId] = useState('intro-openshift');
  const [searchDocQuery, setSearchDocQuery] = useState('');
  
  // Trạng thái trắc nghiệm
  const [quizState, setQuizState] = useState({
    currentQuestionIndex: 0,
    selectedOption: null,
    score: 0,
    showFeedback: false,
    quizFinished: false
  });

  // Trạng thái sao chép thành công
  const [copiedText, setCopiedText] = useState(false);

  // Trình Trực quan hóa Kiến trúc (Visualizer States)
  const [selectedNode, setSelectedNode] = useState('provisioner');

  // --- TRẠNG THÁI TIẾN ĐỘ VÀ ĐỒNG BỘ SUPABASE ---
  const [userId, setUserId] = useState<string>('');
  const [completedDocs, setCompletedDocs] = useState<string[]>([]);
  const [maxQuizScore, setMaxQuizScore] = useState<number>(0);
  const [dbSyncStatus, setDbSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');

  // Khởi tạo User ID và tải dữ liệu tiến trình từ LocalStorage
  useEffect(() => {
    let localUserId = localStorage.getItem('ocp_user_id');
    if (!localUserId) {
      localUserId = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('ocp_user_id', localUserId);
    }
    setUserId(localUserId);

    const localDocs = localStorage.getItem('ocp_completed_docs');
    if (localDocs) {
      setCompletedDocs(JSON.parse(localDocs));
    }
    const localScore = localStorage.getItem('ocp_quiz_score');
    if (localScore) {
      setMaxQuizScore(parseInt(localScore, 10));
    }
  }, []);

  // Tải dữ liệu tiến trình từ Supabase
  useEffect(() => {
    if (!userId) return;

    const fetchProgress = async () => {
      setDbSyncStatus('syncing');
      try {
        const { data, error } = await supabase
          .from('ocp_progress')
          .select('progress')
          .eq('user_id', userId)
          .single();

        if (error) {
          // Nếu lỗi do bản ghi chưa tồn tại, ta sẽ tạo mới ở bước cập nhật tiếp theo
          if (error.code === 'PGRST116') {
            console.log('User chưa có dữ liệu trên DB, sẽ tự động insert khi có cập nhật.');
            setDbSyncStatus('success');
          } else {
            throw error;
          }
        } else if (data && data.progress) {
          const remoteProgress = data.progress;
          const remoteDocs = remoteProgress.completed_docs || [];
          const remoteScore = remoteProgress.quiz_score || 0;

          // Merge dữ liệu Local và Remote
          const mergedDocs = Array.from(new Set([...completedDocs, ...remoteDocs]));
          const mergedScore = Math.max(maxQuizScore, remoteScore);

          setCompletedDocs(mergedDocs);
          setMaxQuizScore(mergedScore);

          localStorage.setItem('ocp_completed_docs', JSON.stringify(mergedDocs));
          localStorage.setItem('ocp_quiz_score', mergedScore.toString());
          setDbSyncStatus('success');
        }
      } catch (err) {
        console.error('Lỗi khi fetch progress từ Supabase:', err);
        setDbSyncStatus('error');
      }
    };

    fetchProgress();
  }, [userId]);

  // Hàm helper để gửi cập nhật tiến trình lên Supabase
  const syncProgressToDb = async (newDocs: string[], newScore: number) => {
    if (!userId) return;
    setDbSyncStatus('syncing');
    try {
      const progressPayload = {
        completed_docs: newDocs,
        quiz_score: newScore
      };

      // Thử update trước, nếu không được thì insert (upsert)
      const { error } = await supabase
        .from('ocp_progress')
        .upsert(
          { 
            user_id: userId, 
            progress: progressPayload, 
            updated_at: new Date().toISOString() 
          },
          { onConflict: 'user_id' }
        );

      if (error) throw error;
      setDbSyncStatus('success');
    } catch (err) {
      console.error('Lỗi khi đồng bộ tiến trình lên Supabase:', err);
      setDbSyncStatus('error');
    }
  };

  // Toggle trạng thái hoàn thành một tài liệu
  const toggleDocComplete = async (docId: string) => {
    const isCompleted = completedDocs.includes(docId);
    let updatedDocs: string[];
    if (isCompleted) {
      updatedDocs = completedDocs.filter(id => id !== docId);
    } else {
      updatedDocs = [...completedDocs, docId];
    }
    setCompletedDocs(updatedDocs);
    localStorage.setItem('ocp_completed_docs', JSON.stringify(updatedDocs));
    await syncProgressToDb(updatedDocs, maxQuizScore);
  };

  // Tính toán phần trăm hoàn thành tiến độ học tập
  const progressPercent = useMemo(() => {
    if (DOCS_DATA.length === 0) return 0;
    return Math.round((completedDocs.length / DOCS_DATA.length) * 100);
  }, [completedDocs]);

  // Lọc tài liệu theo thanh tìm kiếm
  const filteredDocs = useMemo(() => {
    return DOCS_DATA.filter(doc => 
      doc.title.toLowerCase().includes(searchDocQuery.toLowerCase()) || 
      doc.category.toLowerCase().includes(searchDocQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchDocQuery.toLowerCase())
    );
  }, [searchDocQuery]);

  const activeDoc = useMemo(() => {
    return DOCS_DATA.find(d => d.id === selectedDocId) || DOCS_DATA[0];
  }, [selectedDocId]);

  // Copy code utility
  const handleCopy = (text: string) => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Quản lý logic Trắc nghiệm
  const handleOptionSelect = (index: number) => {
    if (quizState.showFeedback) return;
    setQuizState(prev => ({ ...prev, selectedOption: index }));
  };

  const handleQuizSubmit = async () => {
    const isCorrect = quizState.selectedOption === QUIZ_QUESTIONS[quizState.currentQuestionIndex].answer;
    const finalScore = isCorrect ? quizState.score + 1 : quizState.score;
    
    setQuizState(prev => ({
      ...prev,
      showFeedback: true,
      score: finalScore
    }));

    // Nếu đây là câu hỏi cuối cùng, cập nhật điểm cao nhất nếu cần
    const isLast = quizState.currentQuestionIndex === QUIZ_QUESTIONS.length - 1;
    if (isLast) {
      const newMaxScore = Math.max(maxQuizScore, finalScore);
      setMaxQuizScore(newMaxScore);
      localStorage.setItem('ocp_quiz_score', newMaxScore.toString());
      await syncProgressToDb(completedDocs, newMaxScore);
    }
  };

  const handleNextQuestion = () => {
    const isLast = quizState.currentQuestionIndex === QUIZ_QUESTIONS.length - 1;
    if (isLast) {
      setQuizState(prev => ({ ...prev, quizFinished: true }));
    } else {
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedOption: null,
        showFeedback: false
      }));
    }
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestionIndex: 0,
      selectedOption: null,
      score: 0,
      showFeedback: false,
      quizFinished: false
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-red-500/30 selection:text-white">
      
      {/* HEADER BAR */}
      <header className="border-b border-slate-800 bg-slate-950/80 sticky top-0 z-40 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-lg text-white font-black tracking-wider text-xl shadow-lg shadow-red-600/20">
            RHOCP
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Cổng Kiến Thức OpenShift BareMetal <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded font-semibold">Technical Deep Dive</span>
            </h1>
            <p className="text-xs text-slate-400">Tài liệu, Thực tế triển khai, Kiến trúc tương tác & CLI</p>
          </div>
        </div>

        {/* STATUS & PROGRESS */}
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          {/* Supabase Status Indicator */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
            <Database className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400">Đồng bộ:</span>
            {dbSyncStatus === 'syncing' && (
              <span className="flex items-center gap-1 text-yellow-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Đang lưu...
              </span>
            )}
            {dbSyncStatus === 'success' && (
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span> Đã lưu Cloud
              </span>
            )}
            {dbSyncStatus === 'error' && (
              <span className="text-red-500 font-medium">Lỗi kết nối</span>
            )}
            {dbSyncStatus === 'idle' && (
              <span className="text-slate-500">Sẵn sàng</span>
            )}
          </div>

          {/* Navigation Tabs */}
          <nav className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 w-full md:w-auto overflow-x-auto">
            <button 
              onClick={() => setActiveTab('docs')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'docs' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              📚 Tài liệu sâu
            </button>
            <button 
              onClick={() => setActiveTab('visualizer')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'visualizer' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              📐 Sơ đồ Tương tác
            </button>
            <button 
              onClick={() => setActiveTab('commands')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'commands' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              💻 Lệnh & Config
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'quiz' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}>
              🎯 Trắc nghiệm
            </button>
          </nav>
        </div>
      </header>

      {/* OVERALL PROGRESS BAR */}
      <div className="bg-slate-900/40 border-b border-slate-900 py-3 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs md:text-sm">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-red-500" />
            <span className="text-slate-300">Tiến độ học của bạn: <strong>{progressPercent}%</strong> ({completedDocs.length}/{DOCS_DATA.length} chủ đề)</span>
          </div>
          <div className="flex items-center gap-4 flex-1 md:max-w-md">
            <div className="w-full bg-slate-950 rounded-full h-2.5 border border-slate-800">
              <div 
                className="bg-gradient-to-r from-red-600 to-amber-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            {maxQuizScore > 0 && (
              <span className="text-amber-400 font-bold whitespace-nowrap">
                Quiz cao nhất: {maxQuizScore}/{QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">

        {/* ================= SECTION 1: TÀI LIỆU CHUYÊN SÂU ================= */}
        {activeTab === 'docs' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Sidebar Tìm kiếm & Danh mục */}
            <aside className="lg:col-span-1 space-y-4">
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 space-y-3">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Tìm kiếm</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm chủ đề..." 
                    value={searchDocQuery}
                    onChange={(e) => setSearchDocQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-3 pr-8 text-sm focus:outline-none focus:border-red-500 text-white placeholder-slate-500"
                  />
                  {searchDocQuery && (
                    <button onClick={() => setSearchDocQuery('')} className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white text-xs">✕</button>
                  )}
                </div>
              </div>

              {/* Nhóm tài liệu */}
              <div className="bg-slate-900/40 p-2 rounded-xl border border-slate-800/80 space-y-1">
                {filteredDocs.length === 0 ? (
                  <p className="text-xs text-slate-500 p-4 text-center">Không tìm thấy tài liệu phù hợp.</p>
                ) : (
                  filteredDocs.map((doc) => {
                    const isCompleted = completedDocs.includes(doc.id);
                    return (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDocId(doc.id)}
                        className={`w-full text-left p-3 rounded-lg transition-all flex flex-col gap-1 relative ${selectedDocId === doc.id ? 'bg-red-950/40 border border-red-500/40 text-white' : 'hover:bg-slate-800/50 text-slate-400 border border-transparent'}`}>
                        <div className="flex justify-between items-center w-full">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-red-400 opacity-80">{doc.category}</span>
                          {isCompleted && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          )}
                        </div>
                        <span className="text-sm font-semibold leading-snug">{doc.title}</span>
                        <span className="text-xs text-slate-500 line-clamp-1">{doc.summary}</span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Tip box */}
              <div className="bg-gradient-to-r from-red-950/20 to-slate-950 p-4 rounded-xl border border-red-900/20 text-xs text-slate-400 leading-relaxed">
                <span className="font-bold text-red-400 block mb-1">💡 Lời khuyên Kỹ thuật:</span>
                Khi chạy trên BareMetal thực tế, hãy luôn đảm bảo card mạng IPMI/iDRAC được phân vùng riêng biệt khỏi VLAN dữ liệu chung của pod để bảo vệ cụm an toàn tối đa.
              </div>
            </aside>

            {/* Nội dung tài liệu hiển thị */}
            <article className="lg:col-span-3 bg-slate-900/20 border border-slate-800/60 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm relative flex flex-col justify-between min-h-[500px]">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-500 mb-1">
                      <span>{activeDoc.category}</span>
                      <span>•</span>
                      <span>Kỹ thuật chuyên sâu</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white leading-tight">{activeDoc.title}</h2>
                  </div>

                  {/* Button Mark as Completed */}
                  <button
                    onClick={() => toggleDocComplete(activeDoc.id)}
                    className={`flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg border transition-all shadow-md shrink-0 cursor-pointer ${
                      completedDocs.includes(activeDoc.id)
                        ? 'bg-emerald-600/25 border-emerald-500 text-emerald-400 hover:bg-emerald-600/35'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-red-500 hover:text-white'
                    }`}
                  >
                    {completedDocs.includes(activeDoc.id) ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Đã Hoàn Thành ✓</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-slate-500" />
                        <span>Đánh dấu Hoàn Thành</span>
                      </>
                    )}
                  </button>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  {activeDoc.content}
                </div>
              </div>

              {/* Navigation button at bottom */}
              <div className="border-t border-slate-900 mt-8 pt-4 flex justify-between text-xs text-slate-500">
                <span>Mẹo: Hãy đọc kỹ tài liệu trước khi tiến hành trả lời Quiz trắc nghiệm.</span>
                <span className="font-mono">ID: {activeDoc.id}</span>
              </div>
            </article>
          </div>
        )}

        {/* ================= SECTION 2: SƠ ĐỒ KIẾN TRÚC TƯƠNG TÁC ================= */}
        {activeTab === 'visualizer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Sơ đồ tương tác dạng đồ họa */}
            <div className="lg:col-span-7 bg-slate-900/30 p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Sơ đồ triển khai OpenShift Baremetal (IPI Mode)</h3>
                <p className="text-xs text-slate-400 mb-6">Nhấp vào từng thành phần để xem chi tiết thông số và vai trò kỹ thuật cụ thể trong hạ tầng vật lý.</p>
              </div>

              {/* Sơ đồ trực quan dạng Grid/Flexbox tự thiết kế */}
              <div className="space-y-6 py-6">
                
                {/* Lớp Mạng quản trị Ngoài băng BMC */}
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-ping"></span>
                    Mạng Quản trị Out-Of-Band (OOB VLAN - IPMI/iDRAC)
                  </div>
                  <button 
                    onClick={() => setSelectedNode('bmc')}
                    className={`text-xs px-3 py-1 rounded-md transition-all ${selectedNode === 'bmc' ? 'bg-yellow-500 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}>
                    Xem Chi Tiết BMC
                  </button>
                </div>

                {/* Đường liên kết tượng trưng */}
                <div className="flex justify-center my-[-10px]">
                  <div className="w-1 h-6 bg-gradient-to-b from-yellow-500/50 to-red-500/50"></div>
                </div>

                {/* Cụm máy chủ điều khiển Provisioner & Master */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Provisioner Card */}
                  <div 
                    onClick={() => setSelectedNode('provisioner')}
                    className={`cursor-pointer p-4 rounded-xl border transition-all flex flex-col justify-between text-left ${selectedNode === 'provisioner' ? 'bg-amber-950/20 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}>
                    <div>
                      <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono">Helper</span>
                      <h4 className="text-white font-bold text-sm mt-2">Provisioner Node</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">Cung cấp Ironic & Boot OS</p>
                  </div>

                  {/* 3x Masters */}
                  <div 
                    onClick={() => setSelectedNode('master')}
                    className={`cursor-pointer p-4 rounded-xl border transition-all md:col-span-3 flex flex-col justify-between text-left ${selectedNode === 'master' ? 'bg-red-950/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}>
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded font-mono">Control Plane (Master-0/1/2)</span>
                        <span className="text-[10px] text-emerald-400 font-bold">HA Active (etcd)</span>
                      </div>
                      <h4 className="text-white font-bold text-sm mt-2">Cụm 3x Master Nodes Vật lý</h4>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="bg-slate-950/60 py-1.5 rounded border border-slate-800 text-[10px] text-slate-300">master-0</div>
                      <div className="bg-slate-950/60 py-1.5 rounded border border-slate-800 text-[10px] text-slate-300">master-1</div>
                      <div className="bg-slate-950/60 py-1.5 rounded border border-slate-800 text-[10px] text-slate-300">master-2</div>
                    </div>
                  </div>
                </div>

                {/* Đường liên kết SDN */}
                <div className="flex justify-center my-[-10px]">
                  <div className="w-1 h-6 bg-gradient-to-b from-red-500/50 to-blue-500/50"></div>
                </div>

                {/* Cụm Workers */}
                <div 
                  onClick={() => setSelectedNode('worker')}
                  className={`cursor-pointer p-5 rounded-xl border transition-all text-left ${selectedNode === 'worker' ? 'bg-blue-950/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded font-mono">Compute Layer (Workers)</span>
                    <span className="text-xs text-slate-400">Scale tự động bằng Machine Set</span>
                  </div>
                  <h4 className="text-white font-bold text-sm">Cụm Worker Nodes (Chạy ứng dụng, GPU, Storage ODF)</h4>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-center text-xs">
                    <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                      <div className="font-semibold text-slate-200">worker-0</div>
                      <div className="text-[10px] text-slate-500">NVMe SSDs</div>
                    </div>
                    <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                      <div className="font-semibold text-slate-200">worker-1</div>
                      <div className="text-[10px] text-slate-500">NVIDIA vGPU</div>
                    </div>
                    <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                      <div className="font-semibold text-slate-200">worker-2</div>
                      <div className="text-[10px] text-slate-500">Dual 25G NIC</div>
                    </div>
                    <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                      <div className="font-semibold text-slate-200">worker-...</div>
                      <div className="text-[10px] text-slate-500">Dễ dàng scale</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Gợi ý mạng */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-400 text-center">
                👉 Nhấp vào các khối màu ở trên để tải dữ liệu kỹ thuật và xem cách chúng phối hợp thực tế.
              </div>
            </div>

            {/* Chi tiết kỹ thuật của thành phần đang chọn */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Chi tiết Thành phần</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{NODE_DETAILS[selectedNode as keyof typeof NODE_DETAILS].title}</h3>
                  <span className="inline-block text-xs bg-slate-800 text-slate-300 font-mono px-2 py-1 rounded mb-4">{NODE_DETAILS[selectedNode as keyof typeof NODE_DETAILS].role}</span>
                  
                  <div className="space-y-4 text-sm text-slate-300">
                    <div>
                      <span className="text-xs text-slate-500 block">Khuyến nghị Phần cứng:</span>
                      <strong className="text-white">{NODE_DETAILS[selectedNode as keyof typeof NODE_DETAILS].hardware}</strong>
                    </div>

                    <div className="border-t border-slate-800/80 pt-4">
                      <span className="text-xs text-slate-500 block mb-1">Mô tả và Trách nhiệm:</span>
                      <p className="leading-relaxed text-slate-300 text-xs md:text-sm">{NODE_DETAILS[selectedNode as keyof typeof NODE_DETAILS].description}</p>
                    </div>

                    <div className="border-t border-slate-800/80 pt-4">
                      <span className="text-xs text-slate-500 block mb-1">Cấu hình IP Mạng minh họa:</span>
                      <div className="space-y-1">
                        {NODE_DETAILS[selectedNode as keyof typeof NODE_DETAILS].ips.map((ip, i) => (
                          <code key={i} className="block bg-slate-950 px-2 py-1 rounded text-red-400 text-xs font-mono">{ip}</code>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-red-950/20 p-4 rounded-xl border border-red-500/20 text-xs">
                  <span className="font-bold text-red-400 block mb-1">Cơ chế quản lý tập trung:</span>
                  Tất cả cấu hình hệ điều hành từ BIOS, mạng đến SSH keys của cụm CoreOS đều được gói gọn và đồng bộ từ Master xuống thông qua tệp khai báo <strong>Ignition</strong>.
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= SECTION 3: TRA CỨU CLI VÀ CẤU HÌNH YAML ================= */}
        {activeTab === 'commands' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Cột trái: Trình duyệt CLI Cheat Sheet */}
            <div className="lg:col-span-6 bg-slate-900/30 p-6 rounded-2xl border border-slate-800/80 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Cẩm nang dòng lệnh `oc` cho OpenShift</h3>
                <p className="text-xs text-slate-400">Các lệnh vận hành cốt lõi cho quản trị viên cụm Baremetal.</p>
              </div>

              <div className="space-y-6">
                {COMMANDS_DATA.map((group, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-sm font-bold text-red-400 border-l-2 border-red-500 pl-2 uppercase tracking-wide">{group.category}</h4>
                    <div className="space-y-2">
                      {group.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="bg-slate-950 p-3 rounded-lg border border-slate-800/60 group hover:border-slate-700 transition-all">
                          <div className="flex justify-between items-start gap-4">
                            <code className="text-xs font-mono text-emerald-400 break-all select-all">{item.cmd}</code>
                            <button 
                              onClick={() => handleCopy(item.cmd)}
                              className="text-slate-500 hover:text-white text-xs whitespace-nowrap bg-slate-900 px-2.5 py-1 rounded border border-slate-800 cursor-pointer flex items-center gap-1">
                              <Copy className="w-3.5 h-3.5" /> Sao chép
                            </button>
                          </div>
                          <p className="text-xs text-slate-400 mt-2">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cột phải: Cấu hình install-config.yaml mẫu */}
            <div className="lg:col-span-6 bg-slate-900/30 p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">install-config.yaml mẫu</h3>
                    <p className="text-xs text-slate-400">File khai báo thiết lập IPI BareMetal cốt lõi.</p>
                  </div>
                  <button 
                    onClick={() => handleCopy(INSTALL_CONFIG_YAML)}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-all shadow-md shadow-red-600/10 cursor-pointer flex items-center gap-1">
                    {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedText ? 'Đã sao chép! ✓' : 'Sao chép Toàn bộ'}
                  </button>
                </div>

                <div className="relative">
                  <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed max-h-[500px]">
                    {INSTALL_CONFIG_YAML}
                  </pre>
                  <div className="absolute bottom-2 right-2 bg-slate-900/90 text-[10px] text-slate-500 px-2 py-1 rounded border border-slate-800">
                    YAML Format
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 mt-6 space-y-2">
                <span className="font-semibold text-xs text-white block">📌 Giải thích tham số cấu hình:</span>
                <ul className="text-xs text-slate-400 space-y-1 list-disc pl-4 leading-relaxed">
                  <li><strong className="text-slate-300">apiVIPs & ingressVIPs:</strong> IP ảo di động tự động cân bằng tải API và ứng dụng.</li>
                  <li><strong className="text-slate-300">provisioningNetworkCIDR:</strong> Dải mạng phụ không định tuyến, Metal3 dùng riêng để boot PXE cài OS sạch.</li>
                  <li><strong className="text-slate-300">rootDeviceHints:</strong> Chỉ định chính xác ổ cứng cài hệ điều hành, tránh ghi đè dữ liệu đĩa dữ liệu khác.</li>
                </ul>
              </div>
            </div>

          </div>
        )}

        {/* ================= SECTION 4: HỆ THỐNG TRẮC NGHIỆM KỸ THUẬT ================= */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto w-full bg-slate-900/30 p-6 md:p-8 rounded-2xl border border-slate-800/80">
            
            {/* Header trắc nghiệm */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Kiểm tra Kiến thức Hệ thống</h3>
                <p className="text-xs text-slate-400">Đánh giá nhanh mức độ thấu hiểu của bạn về OpenShift Baremetal.</p>
              </div>
              <span className="text-sm font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full">
                {quizState.currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            {/* Trạng thái đã hoàn thành */}
            {quizState.quizFinished ? (
              <div className="text-center py-12 space-y-6">
                <div className="text-6xl animate-bounce">🏆</div>
                <h4 className="text-2xl font-bold text-white">Bạn đã hoàn thành bài kiểm tra!</h4>
                <p className="text-slate-300">
                  Kết quả đạt được: <span className="text-emerald-400 font-extrabold text-xl">{quizState.score}</span> trên tổng số <span className="font-bold">{QUIZ_QUESTIONS.length}</span> câu hỏi chính xác.
                </p>
                <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 max-w-sm mx-auto text-xs text-slate-400 leading-relaxed">
                  {quizState.score === QUIZ_QUESTIONS.length ? (
                    <span className="text-emerald-400 font-bold block mb-1">🎉 Xuất sắc! Bạn là Chuyên gia OpenShift BareMetal!</span>
                  ) : (
                    <span className="text-amber-400 font-bold block mb-1">💪 Hãy tiếp tục cố gắng để nâng cao điểm số!</span>
                  )}
                  Bạn đã làm quen rất tốt các khái niệm CoreOS, CNI đa mạng, IPI, và kiến trúc tự động hóa Metal3.
                </div>
                <button 
                  onClick={resetQuiz}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md shadow-red-600/20 cursor-pointer"
                >
                  Làm lại bài kiểm tra
                </button>
              </div>
            ) : (
              // Thân câu hỏi
              <div className="space-y-6">
                <h4 className="text-lg font-semibold text-white leading-relaxed">
                  {QUIZ_QUESTIONS[quizState.currentQuestionIndex].question}
                </h4>

                {/* Các phương án trả lời */}
                <div className="space-y-3">
                  {QUIZ_QUESTIONS[quizState.currentQuestionIndex].options.map((option, idx) => {
                    let optionStyle = "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700";
                    
                    if (quizState.selectedOption === idx) {
                      optionStyle = "border-red-500 bg-red-950/20 text-white";
                    }

                    if (quizState.showFeedback) {
                      if (idx === QUIZ_QUESTIONS[quizState.currentQuestionIndex].answer) {
                        optionStyle = "border-emerald-500 bg-emerald-950/20 text-emerald-300 font-medium";
                      } else if (quizState.selectedOption === idx) {
                        optionStyle = "border-red-500 bg-red-950/30 text-red-300 line-through";
                      } else {
                        optionStyle = "border-slate-850 bg-slate-950/40 text-slate-500 cursor-not-allowed";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={quizState.showFeedback}
                        onClick={() => handleOptionSelect(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all text-sm flex items-start gap-3 cursor-pointer ${optionStyle}`}>
                        <span className="bg-slate-900 px-2 py-0.5 rounded text-xs font-bold border border-slate-800">{String.fromCharCode(65 + idx)}</span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Trạng thái Feedback sau khi trả lời */}
                {quizState.showFeedback && (
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider block text-amber-400">💡 Giải thích chi tiết:</span>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {QUIZ_QUESTIONS[quizState.currentQuestionIndex].explanation}
                    </p>
                  </div>
                )}

                {/* Nút hành động */}
                <div className="flex justify-end pt-4 border-t border-slate-800/60">
                  {!quizState.showFeedback ? (
                    <button
                      disabled={quizState.selectedOption === null}
                      onClick={handleQuizSubmit}
                      className={`font-semibold px-6 py-2.5 rounded-xl transition-all shadow-md cursor-pointer ${
                        quizState.selectedOption !== null 
                          ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/10' 
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Xác nhận đáp án
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-600/10 cursor-pointer"
                    >
                      {quizState.currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'Xem kết quả chung cuộc' : 'Câu hỏi tiếp theo'}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER BAR */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-6 text-center text-xs text-slate-500">
        <p className="mb-2">OpenShift & BareMetal Learning Platform — Được phát triển với mục đích hướng dẫn, hỗ trợ cộng đồng kỹ sư hệ thống.</p>
        <p>© 2026 Toàn bộ thông tin dựa trên khuyến nghị kỹ thuật của Red Hat. Red Hat & OpenShift là nhãn hiệu của Red Hat, Inc.</p>
      </footer>

    </div>
  );
}
