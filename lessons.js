window.HANDBOOK_LESSONS = [
  {
    id: "claude-md",
    category: "basics",
    level: "Cơ bản",
    title: "Viết CLAUDE.md cho dự án",
    summary: "Ghi lại những điều Claude không tự đọc ra từ code: lệnh kiểm tra, quy ước ngầm và các quyết định của team.",
    intro: "CLAUDE.md là file Markdown được Claude Code nạp vào đầu mỗi phiên làm việc trong repo. Hãy coi nó như tờ ghi chú bàn giao cho một đồng nghiệp giỏi nhưng mới vào team. Không cần giải thích kiến trúc hay cấu trúc thư mục vì Claude tự đọc được. Thứ cần ghi là những điều nằm ngoài code: lệnh chạy một test đơn lẻ, thư mục trông như bỏ đi nhưng vẫn chạy production, hay API cũ phải giữ một field vì app mobile chưa cập nhật.",
    benefit: "Mỗi dòng trong CLAUDE.md chiếm một chút sự chú ý của Claude ở mọi task, nên file càng ngắn và đúng trọng tâm thì càng hiệu quả. Một dòng như “giữ field trackingNumber khi sửa response vì app mobile 3.x vẫn đọc” giúp Claude nhận ra ràng buộc ngay cả khi trong repo chỉ có client web mới. Thiếu dòng đó, bạn thường chỉ biết khi QA báo lỗi trên mobile.",
    when: [
      "Claude mắc cùng một lỗi lần thứ hai, hoặc bạn đang gõ lại đúng lời nhắc đã gõ ở phiên trước.",
      "Code review bắt được điều Claude lẽ ra phải biết về codebase này, chẳng hạn helper xử lý lỗi mà team đã thống nhất.",
      "Một engineer mới vào team cũng sẽ cần đúng thông tin đó để làm việc trơn tru trong tuần đầu.",
      "Không cần ghi những gì Claude tự tìm được khi đọc repo và chắc chắn sẽ đi tìm: cấu trúc thư mục, framework đang dùng, cách đặt tên đã thấy rõ trong code."
    ],
    steps: [
      "Chạy /init ở thư mục gốc để có bản nháp. Nếu đã có CLAUDE.md, /init đề xuất chỉnh sửa thay vì ghi đè. Từ bản nháp, việc chính là xóa bớt: giữ file dưới 200 dòng.",
      "Giữ bốn nhóm nội dung: lệnh kiểm tra (build, chạy một test file, lint, typecheck), những chỗ code dễ gây hiểu lầm, quyết định không nằm trong repo, và những điều bạn đã phải sửa Claude hai lần. Chạy thử từng lệnh và đối chiếu với job CI trước khi ghi.",
      "Viết chỉ dẫn đủ cụ thể để kiểm chứng được: “chạy dotnet test tests/Api.Tests trước khi commit” thay vì “nhớ test kỹ”. Nhóm theo các heading như Commands, Conventions, Gotchas để dễ rà.",
      "Mở một phiên mới, chạy /context all và xác nhận file nằm trong mục Memory files. Đưa một ticket tiêu biểu rồi hỏi Claude định chạy test nào, giữ contract nào. Trả lời sai nghĩa là có dòng gây hiểu lầm hoặc còn thiếu thông tin.",
      "Sở thích cá nhân như URL sandbox hay dữ liệu test riêng nên đặt trong CLAUDE.local.md và thêm file này vào .gitignore. Định kỳ chạy /doctor prompt-audit để tìm chỉ dẫn lỗi thời, mâu thuẫn hoặc trỏ tới file không còn tồn tại."
    ],
    examples: [
      { label: "Trong Claude Code", code: "/init" },
      { label: "File · CLAUDE.md gọn cho repo .NET + Angular", code: "# Commands\n- Build API: dotnet build src/Api\n- Chạy một test class: dotnet test tests/Api.Tests --filter \"FullyQualifiedName~ShipmentLookupTests\"\n- Frontend: cd web && npm run lint && npm test -- --watch=false\n- Integration test cần SQL Server local: docker compose -f docker-compose.test.yml up -d\n\n# Conventions\n- Lỗi nghiệp vụ trả qua ProblemDetailsFactory trong src/Api/Errors, không throw string\n- src/Legacy/ vẫn chạy production nhưng không copy pattern của nó sang code mới\n\n# Gotchas\n- Response tra cứu vận đơn phải giữ field trackingNumber: app mobile 3.x vẫn đọc\n- Không sửa src/Api.Client/Generated, sinh lại bằng npm run gen:client" },
      { label: "Prompt · rà lại CLAUDE.md đang có", code: "Đọc CLAUDE.md và pipeline CI của backend. Đánh dấu ba loại dòng: (1) Claude tự suy ra được từ code, nên xóa; (2) lệnh đã khác với CI; (3) quy tắc tuyệt đối, nên chuyển sang hook hoặc deny rule. Dẫn file làm căn cứ, đề xuất bản sửa dưới 200 dòng, chưa ghi file." },
      { label: "Prompt · thử ở phiên mới", code: "Tôi sắp đổi response của API tra cứu vận đơn. Dựa trên hướng dẫn dự án, cho biết client nào cần tương thích, test nào nên chạy và điều gì còn phải hỏi người phụ trách API. Dừng trước khi sửa code." }
    ],
    tips: [
      "Nếu phải thêm IMPORTANT hay viết hoa mà Claude vẫn bỏ qua một dòng, vấn đề thường không nằm ở câu chữ. Hoặc file đã quá dài, hoặc đó là luật không có ngoại lệ và nên chuyển thành hook hay deny rule.",
      "Quy trình nhiều bước như release hay xử lý incident nên viết thành skill. Quy ước chỉ áp dụng cho một thư mục nên chuyển sang .claude/rules/ kèm paths. CLAUDE.md chỉ giữ những gì mọi task đều cần.",
      "Cú pháp @path giúp tách CLAUDE.md thành nhiều file cho dễ quản lý, nhưng nội dung được import vẫn nạp đầy đủ vào context. Import không làm file nhẹ đi.",
      "Đối xử với CLAUDE.md như code: sửa qua PR, review như mọi thay đổi khác. Một review comment lặp lại lần thứ hai là tín hiệu nên thêm một dòng vào file."
    ],
    sources: [
      { label: "Anthropic · Project CLAUDE.md", url: "https://code.claude.com/docs/en/memory#set-up-a-project-claude-md" },
      { label: "Anthropic · Keep CLAUDE.md short", url: "https://code.claude.com/docs/en/best-practices#keep-claude-md-short" }
    ]
  },
  {
    id: "specific-prompt",
    category: "basics",
    level: "Cơ bản",
    title: "Viết prompt có đủ bối cảnh và đích đến",
    summary: "Nêu triệu chứng, điểm bắt đầu, mẫu cần theo và cách kiểm tra để Claude làm đúng ngay từ lượt đầu.",
    intro: "Prompt tốt không cần dài, nhưng phải chứa những thứ Claude không tự nhìn thấy: triệu chứng người dùng gặp, nơi nên bắt đầu tìm, đoạn code mẫu cần làm theo và thế nào thì được coi là xong. Claude đọc code rất nhanh, nên thay vì liệt kê từng bước, hãy mô tả kết quả mong muốn và để nó tự tìm file.",
    benefit: "Với “sửa lỗi login”, Claude phải đoán bạn nói lỗi nào và sẽ dừng khi code trông có vẻ đúng. Với “người dùng bị đăng xuất sau khi token hết hạn; xem phần refresh token trong src/auth, viết test tái hiện rồi sửa”, nó có đủ dữ kiện để tự kiểm chứng. Một câu cụ thể ngay từ đầu thường tiết kiệm cả một vòng sửa qua sửa lại.",
    when: [
      "Sửa bug: nêu triệu chứng, input tái hiện và kết quả đúng mong đợi.",
      "Thêm tính năng theo pattern sẵn có: chỉ ra component hoặc endpoint mẫu để code mới nhất quán với phần còn lại.",
      "Bạn có ưu tiên giữa hai cách làm đều hợp lý, như có thêm thư viện hay không, sửa ở API hay ở UI. Claude không đọc được điều đó từ code nên hãy nói trước.",
      "Không cần quá chi tiết khi bạn chỉ đang khám phá, như “file này có gì nên cải thiện?”. Khi đó chấp nhận sửa hướng nhiều hơn một chút."
    ],
    steps: [
      "Mở đầu bằng kết quả mong muốn, không phải các bước. “Thêm bộ lọc trạng thái vào danh sách vận đơn và giữ được bookmark URL cũ” tốt hơn một danh sách file cần sửa do bạn tự đoán.",
      "Thêm điểm tựa: file hoặc thư mục nên xem trước, một pattern cần làm theo (“làm giống StatusFilterComponent”), các ràng buộc (“không thêm thư viện mới”).",
      "Ghi cách kiểm tra ngay trong prompt: test nào phải xanh, lệnh nào phải exit 0, output nào phải khớp fixture. Có phép kiểm tra, Claude sẽ tự chạy và sửa tiếp thay vì dừng sau lần thử đầu tiên.",
      "Đưa nguyên tài liệu gốc thay vì kể lại: @ file log, dán screenshot lỗi, dán stack trace. Claude đọc bản gốc chính xác hơn bản tóm tắt của bạn.",
      "Khi muốn bản đầy đủ chứ không phải bản tối thiểu, nói rõ phạm vi bằng “be ambitious” hoặc liệt kê cụ thể: empty state, error state, điều hướng bằng bàn phím, test cho case biên."
    ],
    examples: [
      { label: "Prompt · sửa bug có đích đến", code: "Người dùng báo trang tra cứu vận đơn trả 500 khi mã có khoảng trắng ở cuối, ví dụ \"DEMO-42 \". Bắt đầu từ ShipmentLookupController. Viết integration test tái hiện trước, sau đó sửa để mã được trim và API trả 200. Chạy lại test đó và cả ShipmentLookupTests, báo lệnh đã chạy kèm kết quả." },
      { label: "Prompt · làm theo pattern có sẵn", code: "Thêm bộ lọc theo hãng vận chuyển vào danh sách vận đơn, làm theo đúng cách StatusFilterComponent đang lưu trạng thái vào query param. Không thêm thư viện mới. Xong thì chạy npm test -- --watch=false cho thư mục shipments." },
      { label: "Prompt · mở rộng phạm vi có chủ đích", code: "Dựng trang cấu hình ngưỡng cảnh báo trễ hàng theo mockup đính kèm. Be ambitious: có loading, empty và error state, validate số âm, lưu qua API thật, điều hướng được bằng bàn phím, có unit test cho phần validate. Cuối cùng liệt kê những gì bạn chủ động bỏ qua." },
      { label: "Terminal · Bash, đưa output vào thẳng prompt", code: "dotnet test tests/Api.Tests 2>&1 | claude -p \"Nhóm các test fail theo nguyên nhân gốc. Mỗi nhóm nêu một test tiêu biểu và file nên mở đầu tiên.\"" }
    ],
    tips: [
      "Các cụm như “think hard” hay “be thorough” giờ chỉ là lời văn bình thường, không còn là từ khóa làm Claude suy nghĩ sâu hơn. Muốn Claude cân nhắc kỹ, tăng effort. Muốn Claude làm nhiều hơn, nói rõ phạm vi.",
      "Đừng tự liệt kê file khi chưa chắc. Một danh sách sai khiến Claude bỏ qua nơi thực sự có lỗi. Mô tả triệu chứng và để nó tự dò.",
      "Với tác vụ đo được như bundle size, thời gian query hay coverage, ghi rõ con số đích. Claude biết khi nào dừng, còn bạn có tiêu chí nghiệm thu rõ ràng.",
      "Một prompt dùng hiệu quả đến lần thứ ba là ứng viên để lưu thành skill, giúp cả team gọi lại bằng /tên-skill."
    ],
    sources: [
      { label: "Anthropic · Write a specific prompt", url: "https://code.claude.com/docs/en/best-practices#write-a-specific-prompt" },
      { label: "Anthropic · Prompt library", url: "https://code.claude.com/docs/en/prompt-library" }
    ]
  },
  {
    id: "file-references",
    category: "basics",
    level: "Cơ bản",
    title: "Đưa đúng file, log và ảnh vào prompt",
    summary: "Dùng @, ! và ảnh chụp màn hình để Claude đọc bằng chứng gốc thay vì đoán từ lời kể của bạn.",
    intro: "Trong ô nhập của Claude Code, @ trỏ thẳng tới file hoặc thư mục: với file, nội dung được đưa vào hội thoại; với thư mục, bạn nhận danh sách mục bên trong. Dấu ! ở đầu dòng chạy một lệnh shell ngay trong phiên và đưa output vào context. Ảnh chụp màn hình có thể dán trực tiếp vào ô nhập. Cả ba cách đều giúp bạn đưa bằng chứng gốc thay vì diễn giải lại.",
    benefit: "Khi repo có cả client sinh tự động lẫn client viết tay cùng khai báo ShipmentDto, việc chỉ rõ contract nào là nguồn sự thật và client nào đang được Angular import sẽ quyết định kết luận về tương thích. Tương tự, dán đúng ảnh màn hình lỗi layout nhanh và chính xác hơn nhiều so với tả “bảng bị lệch sang phải”.",
    when: [
      "Bạn đã biết chính xác hai, ba file cần đối chiếu, như OpenAPI contract và model TypeScript.",
      "Có log, stack trace hoặc output build cần phân tích. Dùng ! hoặc pipe vào claude -p thay vì copy tay.",
      "Lỗi giao diện hoặc cần so với mockup thiết kế: dán ảnh để Claude so sánh trực quan.",
      "Không nên ép Claude vào file bạn đoán khi chưa biết lỗi nằm ở đâu. Lúc đó hãy mô tả triệu chứng và để nó tự tìm."
    ],
    steps: [
      "Gõ @ rồi chọn trong danh sách gợi ý để lấy đúng đường dẫn. Nói rõ vai trò từng file: file nào là nguồn sự thật, file nào đang bị nghi ngờ.",
      "Nêu đúng câu hỏi cần trả lời. Với API contract, nói rõ bạn đang kiểm tra field bị bỏ hẳn hay field mang giá trị null, vì client có thể xử lý hai trường hợp này khác nhau.",
      "Khi cần output của một lệnh, gõ ! ở đầu dòng, ví dụ ! git log --oneline -10. Lệnh chạy ngay mà không qua bước Claude xin phép, output vào context và Claude phản hồi dựa trên đó.",
      "Với ảnh, dán bằng Ctrl+V, hoặc Alt+V trên Windows nếu terminal chặn Ctrl+V. Chip [Image #1] xuất hiện để bạn nhắc tới ảnh theo thứ tự ngay trong prompt.",
      "Yêu cầu một kết quả rà được ngay, như một payload minh họa kèm dòng code đọc field đó. Chỉ mở rộng sang file thứ ba khi hai file đầu chưa đủ căn cứ."
    ],
    examples: [
      { label: "Prompt · đối chiếu OpenAPI với Angular", code: "Đọc @contracts/openapi.yaml và @web/src/app/shipments/shipment.model.ts. Với response tra cứu vận đơn, deliveryDate có thể thiếu, nhận null hay luôn có giá trị? Cho một JSON hợp lệ theo contract nhưng dễ bị client xử lý sai; nếu hai bên khớp thì giải thích vì sao." },
      { label: "Trong Claude Code · chạy lệnh rồi hỏi tiếp", code: "! dotnet test tests/Api.Tests --filter \"FullyQualifiedName~ShipmentLookupTests\"" },
      { label: "Prompt · so ảnh chụp với mockup", code: "[Image #1] là màn hình hiện tại, [Image #2] là mockup. Liệt kê khác biệt về khoảng cách, font và thứ tự cột trong bảng vận đơn. Với từng khác biệt, chỉ ra component và style gây ra trước khi sửa." },
      { label: "Terminal · đưa log vào một lần hỏi", code: "cat logs/api-2026-11-27.log | claude -p \"Tìm request đầu tiên trả 500 trong log này. Trích nguyên dòng lỗi và correlation id, rồi nêu tầng có khả năng phát sinh lỗi kèm bằng chứng.\"" }
    ],
    tips: [
      "Dùng @ với thư mục khi muốn Claude nắm cấu trúc mà chưa cần đọc nội dung, ví dụ @src/Api/Controllers/ để chọn đúng controller trước khi đi sâu.",
      "Lệnh qua ! chạy ngoài sandbox và không qua bước xin phép, nên chỉ dùng cho lệnh bạn hiểu rõ tác dụng.",
      "Xóa token, connection string và dữ liệu khách hàng khỏi log trước khi đưa vào prompt. Log đã vào hội thoại sẽ đi cùng phiên đó.",
      "Log lớn cỡ hàng trăm MB nên được lọc trước bằng grep hoặc Select-String. Đưa đoạn liên quan kèm đường dẫn file gốc để có thể mở lại khi cần."
    ],
    sources: [
      { label: "Anthropic · Reference files and directories", url: "https://code.claude.com/docs/en/common-workflows#reference-files-and-directories" },
      { label: "Anthropic · Shell mode với tiền tố !", url: "https://code.claude.com/docs/en/interactive-mode#shell-mode-with-prefix" }
    ]
  },
  {
    id: "trace-a-request",
    category: "basics",
    level: "Cơ bản",
    title: "Đọc codebase từ một request",
    summary: "Dùng một request cụ thể để lần ra đúng code path cho ticket đầu tiên trong một repo lạ.",
    intro: "Khi chưa quen codebase, hãy chọn một thao tác người dùng và nhờ Claude lần theo dữ liệu của chính thao tác ấy, từ nút bấm trên UI tới câu query. Cách này hiệu quả hơn đọc tuần tự từng thư mục, nhất là khi repo có nhiều controller hoặc service cùng nhắc đến “shipment” và bạn cần biết thành phần nào thực sự chạy.",
    benefit: "Một bảng ngắn theo thứ tự gọi cho thấy chỗ giá trị bị đổi tên hoặc đổi kiểu. Chẳng hạn UI gửi trackingNumber nhưng query lại lọc theo referenceNumber. Bạn có ngay hai điểm đặt breakpoint và một giả thuyết kiểm chứng được, thay vì một buổi chiều đọc code không định hướng.",
    when: [
      "Ticket đầu tiên trong một repo lạ, khi nhiều thành phần cùng mang tên miền nghiệp vụ.",
      "Bug kiểu “UI gửi đúng mà kết quả sai”, cần biết giá trị bị đổi ở tầng nào.",
      "Chuẩn bị review một PR chạm nhiều tầng mà bạn chưa nắm luồng dữ liệu.",
      "Không cần khi đã biết chính xác file cần sửa; tự mở file sẽ nhanh hơn."
    ],
    steps: [
      "Trên môi trường dev, thực hiện một lần tìm kiếm bằng mã giả lập và ghi lại method, URL, tham số, HTTP status. Dùng thông tin này làm điểm xuất phát.",
      "Yêu cầu Claude nối từng mắt xích bằng route, lời gọi hàm hoặc cấu hình DI. Nếu handler được chọn lúc runtime, yêu cầu chỉ ra điều kiện chọn và đánh dấu rõ phần còn là suy đoán.",
      "Mở file ở điểm giao giữa hai tầng và đối chiếu bằng breakpoint, log local hoặc integration test. Kết quả tìm kiếm theo tên class chưa đủ để kết luận request thực sự đi qua class đó."
    ],
    examples: [
      { label: "Prompt · tổng quan trước khi đi sâu", code: "Cho tôi tổng quan về repo này: các module chính, cách frontend gọi backend, nơi cấu hình DI và nơi định nghĩa route. Kèm bảng thuật ngữ nghiệp vụ bạn gặp trong code, như shipment, consignment, waybill, và chỗ chúng được dùng." },
      { label: "Prompt · dựng đường đi của request", code: "Trong bản dev, thao tác tìm mã DEMO-42 gửi GET đến endpoint tra cứu vận đơn. Tìm route thực tế trong repo rồi lần lượt chỉ ra Angular service gửi request, handler nhận, trường được lọc trong query và nơi response được ánh xạ về UI. Mỗi bước cần file, symbol và bằng chứng nó gọi bước tiếp theo." },
      { label: "Prompt · thu hẹp điểm điều tra", code: "Từ đường đi vừa xác định, chọn hai điểm quan sát để phân biệt “UI gửi sai mã” với “API lọc sai cột”. Cho biết nên thấy giá trị nào tại mỗi điểm nếu request là DEMO-42." }
    ],
    tips: [
      "Hỏi tổng quan trước rồi mới lần theo request. Có bức tranh chung, bạn dễ nhận ra khi đường đi đột nhiên nhảy sang một module bất thường.",
      "Với C# hay TypeScript, cài code intelligence plugin để Claude đi tới định nghĩa và tìm references theo symbol thay vì grep chuỗi, vừa nhanh vừa chính xác hơn trong repo lớn.",
      "Trong một repo lâu năm, shipment, consignment và waybill có thể là ba khái niệm khác nhau. Một bảng thuật ngữ do Claude dựng từ code giúp bạn tránh hiểu nhầm ticket.",
      "Yêu cầu Claude đánh dấu chỗ nào là suy luận. Một đường đi “có vẻ đúng” nhưng sai ở bước DI có thể khiến bạn đặt breakpoint nhầm chỗ cả buổi."
    ],
    sources: [
      { label: "Anthropic · Understand new codebases", url: "https://code.claude.com/docs/en/common-workflows#understand-new-codebases" },
      { label: "Anthropic · Code intelligence plugins", url: "https://code.claude.com/docs/en/plugins/code-intelligence" }
    ]
  },
  {
    id: "steer-session",
    category: "basics",
    level: "Cơ bản",
    title: "Lái phiên làm việc bằng Esc, /clear và /btw",
    summary: "Can thiệp sớm khi Claude đi lệch hướng và biết lúc nào nên bắt đầu lại thay vì sửa thêm lần nữa.",
    intro: "Không cấu hình nào thay được việc theo dõi phút đầu tiên của một task. Claude Code có vài phím điều khiển đáng thuộc lòng: Esc dừng giữa chừng mà vẫn giữ phần đã làm, Esc hai lần mở menu rewind, /clear bắt đầu context mới, /btw hỏi nhanh mà không làm dài hội thoại. Bạn cũng có thể gõ tin nhắn trong lúc Claude đang chạy: tin nhắn được xếp hàng và chuyển cho Claude khi các tool call hiện tại xong.",
    benefit: "Phát hiện Claude sửa nhầm component sau ba mươi giây rẻ hơn nhiều so với review một diff sai sau mười phút. Quan trọng hơn, sau hai lần sửa mà vẫn sai, hội thoại đã chứa hai lần thử thất bại mà Claude phải đọc lại ở mọi lượt. Một prompt mới gói gọn điều đã học thường cho kết quả tốt hơn lần sửa thứ ba.",
    when: [
      "Claude bắt đầu sửa file bạn không ngờ tới hoặc chọn cách bạn đã loại: nhấn Esc ngay và chỉ hướng.",
      "Đã sửa cùng một điểm hai lần mà vẫn sai: /clear rồi viết một prompt tốt hơn.",
      "Chuyển sang ticket không liên quan: /clear để task mới không phải gánh lịch sử của task cũ.",
      "Cần hỏi lại một chi tiết đã có trong phiên, như tên file cấu hình vừa nhắc: dùng /btw."
    ],
    steps: [
      "Theo dõi lượt đầu tiên: Claude đọc file nào, định đi hướng nào. Nếu lệch, nhấn Esc. Claude dừng tool call đang chạy, giữ phần đã làm, và bạn gõ hướng mới.",
      "Muốn bổ sung thông tin mà không cắt ngang, cứ gõ rồi nhấn Enter trong lúc Claude đang làm. Tin nhắn được xếp hàng và đến tay Claude ngay khi các tool call hiện tại kết thúc.",
      "Khi đã sửa hai lần không ăn thua, ghi lại điều vừa học được (giả thuyết sai, file đúng, ràng buộc mới), chạy /clear kèm một tên để lưu phiên cũ, rồi viết prompt mới gói gọn tất cả.",
      "Với câu hỏi phụ, gõ /btw. Câu trả lời hiện trong một lớp phủ riêng, không vào lịch sử hội thoại và không chạy tool nào, nên rất rẻ khi prompt cache còn nóng.",
      "Khi một thử nghiệm đi sai, nhấn Esc hai lần trên ô nhập trống để mở menu rewind và quay về trước lượt đó, thay vì yêu cầu Claude tự hoàn tác."
    ],
    examples: [
      { label: "Prompt · chỉnh hướng sau khi nhấn Esc", code: "Dừng ở đây. Đừng sửa ShipmentGridComponent, lỗi nằm ở tầng API: response đã thiếu carrierCode trước khi tới UI. Mở ShipmentMapper và test của nó trước." },
      { label: "Trong Claude Code · bắt đầu lại, lưu tên phiên cũ", code: "/clear eta-lan-thu-1" },
      { label: "Prompt · prompt mới sau /clear", code: "ETA ở trang chi tiết vận đơn hiển thị sai múi giờ. Đã loại trừ: database lưu UTC đúng, Angular pipe không đổi giờ. Nghi ngờ ShipmentEtaService chuyển giờ hai lần. Viết test với ETA 2026-11-27T10:00Z cho khách ở UTC+7, kỳ vọng hiển thị 17:00, rồi sửa." },
      { label: "Trong Claude Code · câu hỏi phụ", code: "/btw file cấu hình múi giờ mặc định của API tên là gì?" }
    ],
    tips: [
      "Ctrl+G mở prompt trong editor mặc định, tiện khi cần viết prompt dài nhiều đoạn hoặc dán log giữ nguyên định dạng.",
      "Ctrl+B đẩy lệnh đang chạy lâu như build hay test xuống nền, để phiên tiếp tục làm việc khác.",
      "Ctrl+O mở transcript chi tiết. Khi kết quả có vẻ lạ, xem chính xác Claude đã chạy lệnh nào và đọc file nào trước khi kết luận.",
      "Câu “đừng push khi tôi chưa review” trong hội thoại thường được tôn trọng, nhưng có thể mất khi hội thoại được nén. Điều bắt buộc nên nằm trong ask hoặc deny rule."
    ],
    sources: [
      { label: "Anthropic · Steer the session", url: "https://code.claude.com/docs/en/best-practices#steer-the-session" },
      { label: "Anthropic · Phím tắt và hàng đợi tin nhắn", url: "https://code.claude.com/docs/en/interactive-mode#keyboard-shortcuts" }
    ]
  },
  {
    id: "plan-mode",
    category: "workflows",
    level: "Cơ bản",
    title: "Lập kế hoạch với Plan Mode",
    summary: "Chốt phạm vi và tiêu chí nghiệm thu trước khi một thay đổi chạm qua UI, API và database.",
    intro: "Trong Plan Mode, Claude đọc repo, chạy lệnh để khám phá và viết kế hoạch, nhưng không sửa source cho tới khi bạn duyệt. Chế độ này đáng dùng khi một quyết định nhỏ ở UI có thể làm đổi nghĩa dữ liệu ở backend, như bộ lọc có giá trị rỗng, hoặc khi thay đổi chạm nhiều tầng và bạn muốn thấy toàn cảnh trước khi có diff.",
    benefit: "Nếu Angular bỏ hẳn tham số khi người dùng chọn “Tất cả”, còn API hiểu danh sách rỗng là “không khớp vận đơn nào”, cả hai phần có thể qua unit test riêng mà màn hình vẫn sai. Chốt ba ví dụ request và kết quả mong đợi từ sớm thường rẻ hơn nhiều so với sửa ba tầng code sau đó.",
    when: [
      "Thay đổi chạm từ hai tầng trở lên (UI, API, database) hoặc nhiều module bạn chưa nắm rõ.",
      "Còn quyết định nghiệp vụ mơ hồ cần chốt trước, như hành vi khi người dùng chọn “Tất cả”.",
      "Refactor hoặc migration có rủi ro, cần reviewer xem hướng đi trước khi có code.",
      "Không cần khi sửa lỗi chính tả, đổi tên biến hay thay đổi bạn mô tả được diff trong một câu."
    ],
    steps: [
      "Vào Plan Mode bằng Shift+Tab (nhấn đến khi chỉ báo chuyển sang plan), hoặc gõ /plan ở đầu prompt cho riêng một yêu cầu. Từ terminal có thể mở phiên bằng claude --permission-mode plan.",
      "Yêu cầu Claude lần theo filter hiện có để xác định nơi serialize tham số, nơi bind request và nơi tạo query. Với quyết định còn mơ hồ, đề nghị trình hai cách hiểu cùng hệ quả của từng cách.",
      "Đọc kế hoạch như một reviewer. Nhấn Ctrl+G để mở kế hoạch trong editor và sửa trực tiếp chỗ chưa đúng. Chỉ duyệt khi đã có ví dụ cho lần mở trang đầu tiên, khi chọn một trạng thái và khi xóa bộ lọc.",
      "Khi duyệt, chọn cách chạy tiếp: để Claude làm liền mạch ở auto mode, hoặc duyệt từng edit nếu thay đổi nhạy cảm. Chọn “No, keep planning” nếu còn điểm cần bàn."
    ],
    examples: [
      { label: "Trong Claude Code · plan cho một yêu cầu", code: "/plan thêm bộ lọc trạng thái vào danh sách vận đơn, giữ tương thích với bookmark URL cũ" },
      { label: "Terminal · mở phiên ở Plan Mode", code: "claude --permission-mode plan" },
      { label: "Prompt · phân tích tác động", code: "Thêm bộ lọc trạng thái vào danh sách vận đơn. Dựa trên code hiện tại, cho tôi xem request khi chưa lọc, khi chọn Delivered và khi bấm Xóa lọc. Trường hợp nào chưa có contract thì đánh dấu cần quyết định. Nêu file dự kiến sửa và một test bảo vệ hành vi cũ." },
      { label: "Prompt · sau khi chốt nghiệp vụ", code: "Đã thống nhất: khi chọn Tất cả, UI bỏ tham số status và API trả cùng tập kết quả như trước. Cập nhật kế hoạch, nêu cách kiểm tra bookmark URL cũ và những gì kế hoạch này sẽ không làm. Chờ tôi duyệt." }
    ],
    tips: [
      "Kế hoạch được lưu ra đĩa và nạp lại sau khi hội thoại bị nén, nên với task dài, một kế hoạch tốt từ đầu tiếp tục có ích ở các lượt sau.",
      "Kế hoạch dài nhiều nhánh nên chia thành các bước commit được riêng, mỗi bước kết thúc bằng một phép kiểm tra cụ thể.",
      "Plan tốt nêu cả những gì sẽ không làm. Thiếu phần này, phạm vi thường phình ra trong lúc triển khai.",
      "Khi chính bạn còn chưa rõ yêu cầu, Plan Mode giúp được ít. Hãy để Claude phỏng vấn bạn và viết spec trước, rồi mới lập kế hoạch."
    ],
    sources: [
      { label: "Anthropic · Plan mode", url: "https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode" },
      { label: "Anthropic · Plan before editing", url: "https://code.claude.com/docs/en/common-workflows#plan-before-editing" }
    ]
  },
  {
    id: "checkpoint-rewind",
    category: "basics",
    level: "Cơ bản",
    title: "Quay lại một hướng sửa bằng checkpoint",
    summary: "Chọn đúng phần cần khôi phục khi một thử nghiệm đi sai hướng: code, hội thoại hoặc cả hai.",
    intro: "Claude Code tự tạo checkpoint trước mỗi lượt sửa file để bạn có thể quay về trước một thử nghiệm. Chẳng hạn Claude vừa chuyển logic tính phí từ service xuống SQL rồi bạn nhận ra cách đó làm mất khả năng test độc lập. Bạn có thể lấy lại code cũ mà vẫn giữ cuộc trao đổi về lý do bỏ phương án ấy.",
    benefit: "Restore code trả lại các file được theo dõi nhưng giữ nguyên lập luận trong hội thoại, nên lượt sau tận dụng được ngay điều vừa học. Restore conversation phù hợp ở tình huống ngược lại: code trên đĩa đã đúng nhưng bạn muốn đặt lại câu hỏi. Có lối lui rẻ như vậy, bạn dám thử phương án táo bạo hơn trước.",
    when: [
      "Muốn thử một hướng mạnh tay hơn (đổi cấu trúc, đổi thư viện) mà vẫn có đường lui.",
      "Claude vừa sửa sai hướng trên nhiều file và bạn muốn lấy lại code nhưng giữ cuộc thảo luận.",
      "Một đoạn giữa hội thoại đã cũ và chiếm chỗ: dùng Summarize from here để nén riêng đoạn đó.",
      "Không thay cho Git: thay đổi cần chia sẻ, cần giữ qua nhiều ngày hoặc cần review vẫn phải được commit."
    ],
    steps: [
      "Trước thử nghiệm, xem git status, diff và lưu ý những phần bạn tự sửa tay. Nếu cần một mốc bền vững cho cả team, tạo commit theo workflow của repo.",
      "Gõ /rewind, hoặc nhấn Esc hai lần trên ô nhập trống, rồi chọn prompt ngay trước thử nghiệm. Đọc danh sách file sẽ được khôi phục và chọn Restore code, Restore conversation hoặc cả hai. Tùy chọn khôi phục code chỉ xuất hiện khi có thay đổi được theo dõi.",
      "Kiểm tra lại diff và untracked files. File chỉ do lệnh Bash tạo hoặc sửa nằm ngoài checkpoint; ngược lại, file Claude đã theo dõi có thể bị khôi phục cả những chỗ bạn sửa tay sau đó. Migration đã chạy trên database cần xử lý riêng.",
      "Chạy lại test mốc, mô tả ngắn vì sao bỏ hướng cũ, rồi nhờ Claude đề xuất hướng tiếp theo dựa trên trạng thái vừa kiểm tra."
    ],
    examples: [
      { label: "Trong Claude Code", code: "/rewind" },
      { label: "Terminal · đối chiếu sau khi khôi phục", code: "git status --short\ngit diff\ngit diff --cached" },
      { label: "Prompt · tiếp tục từ mốc đã kiểm tra", code: "Tôi vừa khôi phục code về trước thử nghiệm chuyển cách tính phí sang SQL. Kiểm tra service và các file mới còn trong git status. Tóm tắt lý do bỏ hướng cũ, rồi đề xuất cách giữ logic tính phí test được bằng unit test. Khoan sửa file." }
    ],
    tips: [
      "Checkpoint chỉ theo dõi file Claude sửa bằng tool chỉnh sửa trong hội thoại chính. Thay đổi do lệnh shell, do subagent, hay do /code-review --fix chạy nền sẽ không được khôi phục.",
      "Trước một thử nghiệm lớn, commit hoặc stash phần bạn tự sửa. Restore code có thể đưa cả phần sửa tay trong file Claude đã theo dõi về trạng thái cũ.",
      "Migration đã chạy, message đã đẩy ra queue hay file đã upload không thể rewind. Hãy tách những thao tác này thành bước có xác nhận riêng.",
      "Khi muốn giữ cả hai hướng để so sánh, dùng /branch: một nhánh hội thoại thử cách mới, nhánh gốc vẫn còn nguyên để quay lại."
    ],
    sources: [
      { label: "Anthropic · Checkpointing và giới hạn khôi phục", url: "https://code.claude.com/docs/en/checkpointing" }
    ]
  },
  {
    id: "resume-session",
    category: "basics",
    level: "Cơ bản",
    title: "Tiếp tục phiên làm việc hôm qua",
    summary: "Đặt tên phiên theo ticket, mở lại đúng phiên và đối chiếu hội thoại cũ với trạng thái Git hôm nay.",
    intro: "Claude Code lưu các phiên làm việc để bạn quay lại những quyết định đã bàn. claude --continue mở phiên gần nhất trong thư mục hiện tại, claude --resume mở theo tên hoặc qua danh sách chọn. Việc này đặc biệt hữu ích khi task kéo dài nhiều ngày hoặc phải chờ người phụ trách nghiệp vụ xác nhận một trường hợp biên.",
    benefit: "Bạn giữ được lý do đã loại một phương án và cả các checkpoint của phiên. Nhưng code trên đĩa có thể đã đổi do checkout branch, pull hoặc sửa tay. Một lượt đối chiếu ngắn tránh để Claude sửa tiếp dựa trên giả định của ngày hôm qua.",
    when: [
      "Task kéo dài nhiều ngày hoặc đang chờ phản hồi từ PO, QA hay team khác.",
      "Làm song song vài ticket trong cùng repo và cần quay về đúng phiên theo tên.",
      "Muốn thử một hướng khác mà vẫn giữ nguyên hội thoại hiện tại: tách nhánh bằng /branch.",
      "Không nên resume khi task mới không liên quan. Một phiên mới với prompt tốt vừa rẻ hơn vừa tập trung hơn."
    ],
    steps: [
      "Đặt tên phiên theo ticket ngay từ đầu bằng claude -n, hoặc /rename trong phiên. Trước khi tạm dừng, nhờ Claude viết ghi chú bàn giao ngắn gồm quyết định, điểm chưa rõ và phép thử kế tiếp.",
      "Quay lại đúng thư mục và mở bằng claude --resume kèm tên, hoặc /resume trong một phiên đang mở. Dùng claude --continue khi chỉ cần phiên gần nhất.",
      "Đối chiếu trước khi làm tiếp: branch, git status, commit mới của người khác. Yêu cầu Claude mở lại file hoặc test quyết định; nếu ai đó đã sửa đúng đoạn đó, cập nhật kế hoạch theo diff hiện tại.",
      "Muốn thử hướng khác mà vẫn giữ đường cũ, chạy /branch kèm tên. Bản gốc vẫn nằm trong danh sách phiên để bạn quay lại khi cần."
    ],
    examples: [
      { label: "Terminal · mở phiên có tên theo ticket", code: "claude -n LOG-118-eta-fallback" },
      { label: "Terminal · quay lại theo tên", code: "claude --resume LOG-118-eta-fallback" },
      { label: "Trong Claude Code · tách nhánh thử nghiệm", code: "/branch thu-cache-eta" },
      { label: "Prompt · nối lại sau bàn giao", code: "Hôm qua còn câu hỏi ETA nào được ưu tiên khi carrier trả null. Đọc lại quyết định gần nhất, so với branch, git status và logic fallback hiện tại. Chỉ ra phần đã đổi từ lần trước và một test nên chạy đầu tiên." }
    ],
    tips: [
      "Đừng mở cùng một phiên ở hai terminal cùng lúc: cả hai ghi vào một transcript và có thể mất tin nhắn. Cần hai hướng song song thì dùng /branch hoặc thêm --fork-session.",
      "Prompt cache hết hạn khi phiên nghỉ lâu, nên lượt đầu sau khi quay lại thường chậm và tốn hơn. Nếu không cần lịch sử chi tiết, một phiên mới kèm ghi chú bàn giao thường gọn hơn.",
      "Ghi chú bàn giao mà người khác cũng cần đọc nên nằm trong ticket hoặc PR description. Hội thoại chỉ mình bạn thấy.",
      "Phiên không đặt tên vẫn có tên hiển thị mặc định, nhưng tên đó không dùng để resume được. Đặt tên là thói quen rẻ mà có ích."
    ],
    sources: [
      { label: "Anthropic · Manage sessions", url: "https://code.claude.com/docs/en/sessions" }
    ]
  },
  {
    id: "command-map",
    category: "basics",
    level: "Cơ bản",
    title: "Bản đồ lệnh và skill theo từng việc",
    summary: "Biết lệnh nào dùng ở giai đoạn nào, lệnh nào là skill do Claude thực hiện, và những lệnh có thể bỏ qua.",
    intro: "Gõ / trong ô nhập là thấy danh sách lệnh, gõ thêm vài chữ để lọc. Danh sách này có hai loại. Built-in command như /clear, /context hay /rewind chạy logic được viết sẵn trong CLI. Bundled skill như /code-review, /simplify hay /batch là một bộ chỉ dẫn chi tiết giao cho Claude: Claude tự dùng tool để làm, tốn usage như một lượt bình thường, nhận tham số viết sau tên lệnh và có thể tự gọi khi thấy phù hợp. Bài này chỉ giữ những lệnh đáng dùng trong công việc hằng ngày, nhóm theo việc bạn đang làm.",
    benefit: "Claude Code có hơn một trăm lệnh, nhưng phần lớn người dùng chỉ quen năm, sáu cái và tự gõ prompt dài cho những việc đã có lệnh làm tốt hơn. Chẳng hạn nhờ Claude review ngay trong hội thoại vừa viết ra code, trong khi /code-review chạy trong một context riêng, không bị lập luận cũ dẫn dắt. Biết lệnh nào gắn với giai đoạn nào giúp bạn với đúng công cụ đúng lúc, và yên tâm bỏ qua phần còn lại.",
    when: [
      "Mới dùng Claude Code và muốn biết nên học lệnh nào trước, theo thứ tự công việc thay vì theo bảng chữ cái.",
      "Đang tự gõ prompt cho một việc lặp lại như review diff, dọn code hay mở PR: kiểm tra xem đã có lệnh làm sẵn chưa.",
      "Đọc blog cũ thấy nhắc /pr-comments, /vim hay /ultraplan mà gõ không ra: các lệnh này đã bị gỡ, phần kinh nghiệm bên dưới nói dùng gì thay.",
      "Không cần học thuộc cả danh sách. Lệnh dùng một lần như /install-github-app, /setup-bedrock hay /login cứ tra khi cần; các lệnh như /radio, /stickers, /passes không liên quan tới công việc."
    ],
    steps: [
      "Gõ / rồi vài chữ để lọc. Menu khớp cả alias và bỏ qua dấu gạch: gõ /new sẽ chọn /clear, gõ /adddir sẽ chọn /add-dir. Enter chạy lệnh đang được tô sáng. Gõ sai chính tả thì không dòng nào được tô và Enter sẽ báo Unknown command.",
      "Lệnh chỉ được nhận khi đứng đầu tin nhắn, phần chữ phía sau là tham số. Với skill, viết tham số như một prompt ngắn: /code-review high 1234, /loop 10m kiểm tra pipeline của branch này.",
      "Gửi lệnh khi Claude đang làm cũng được: lệnh được xếp hàng và chạy sau lượt hiện tại. Riêng các lệnh xem trạng thái như /status, /tasks, /usage chạy ngay mà không cắt ngang.",
      "Dùng hai bảng tra bên dưới theo giai đoạn công việc. Muốn đọc kỹ một lệnh, gõ tên lệnh vào ô tìm nhanh Ctrl K của sổ tay để mở bài giải thích nó.",
      "Không chắc một lệnh còn tồn tại hay đã đổi tên, gõ /help hoặc /release-notes trên chính bản đang dùng thay vì tin blog. Danh sách thay đổi nhanh và phụ thuộc vào gói, nền tảng."
    ],
    examples: [
      { label: "Bảng tra · từ lúc mở repo tới lúc ship", code: "# Bắt đầu với repo\n/init               tạo CLAUDE.md nháp\n/memory             sửa CLAUDE.md, xem auto memory\n/mcp                kết nối, đăng nhập MCP server\n/permissions        allow, ask, deny rule\n\n# Trong lúc làm\n/plan <việc>        lập kế hoạch trước khi sửa\n/effort, /model     đổi mức suy nghĩ, đổi model\n/btw <câu hỏi>      hỏi phụ, không vào lịch sử\n/context, /compact  xem và giải phóng context\n/add-dir <path>     đọc thêm repo khác (FE, BE tách repo)\n\n# Kiểm chứng\n/verify, /run       dựng app thật để xem thay đổi chạy\n/goal <điều kiện>   làm tiếp tới khi điều kiện đạt\n\n# Review và ship\n/diff               xem mọi thay đổi chưa commit\n/code-review        tìm bug trong diff\n/simplify           dọn code và sửa luôn\n/security-review    rà lỗ hổng trên branch\n/ship, /steward     mở PR, trông CI và review comment" },
      { label: "Bảng tra · song song, giữa các phiên, cấu hình", code: "# Chạy song song và chạy nền\n/subtask <việc>     việc phụ, kết quả quay về phiên này\n/fork, /background  tách phiên ra chạy nền\n/tasks              xem và dừng việc đang chạy nền\n/batch <thay đổi>   chia thay đổi lớn ra nhiều worktree\n/loop, /schedule    lặp trong phiên, chạy định kỳ trên cloud\n\n# Giữa các phiên\n/clear <tên>        sang task mới với context sạch\n/resume, /rename    mở lại phiên, đặt tên phiên\n/branch, /rewind    tách nhánh hội thoại, quay về checkpoint\n\n# Cấu hình và chẩn đoán\n/config, /statusline, /terminal-setup\n/doctor, /debug, /hooks\n/plugin             cài plugin, LSP cho C# và TypeScript\n/usage, /insights   xem chi phí, rà lại thói quen" },
      { label: "Prompt · hỏi Claude nên chạy lệnh nào", code: "Tôi vừa sửa xong bộ lọc trạng thái trong danh sách vận đơn (Angular và API .NET). Trước khi mở PR, trong các lệnh có sẵn của Claude Code nên chạy những lệnh nào, theo thứ tự nào? Mỗi lệnh giải thích một câu nó kiểm tra gì. Chưa chạy lệnh nào." },
      { label: "Trong Claude Code · xem bản đang dùng có gì mới", code: "/release-notes" }
    ],
    tips: [
      "Một số tên quen thuộc là alias: /review là /code-review, /cost và /stats mở /usage, /checkpoint và /undo mở /rewind, /bg là /background, /new và /reset là /clear.",
      "Lệnh đã bị gỡ mà blog cũ còn nhắc: /pr-comments (cứ bảo Claude đọc comment của PR, nó sẽ dùng gh), /vim (vào /config, mục Editor mode), /ultraplan (dùng Plan Mode).",
      "/copy chép câu trả lời gần nhất. Khi câu trả lời có nhiều code block, nó mở bộ chọn để lấy đúng block; nhấn w để ghi ra file thay vì clipboard. /export lưu cả hội thoại ra file text, tiện đính vào ticket khi bàn giao.",
      "Trong terminal có thể ghép tối đa sáu skill ở đầu một tin nhắn, như /write-tests /fix-issue 123: các skill cùng nhận phần chữ cuối làm tham số. Chuỗi ghép dừng ở skill chạy dạng subagent như /code-review, hoặc skill nhận lệnh khác làm tham số như /loop.",
      "Skill của team trong .claude/skills/ hiện cạnh lệnh có sẵn trong menu. Skill trùng tên với một bundled skill sẽ chạy thay bản có sẵn; riêng với code-review, alias /review vẫn gọi bản gốc."
    ],
    sources: [
      { label: "Anthropic · Commands", url: "https://code.claude.com/docs/en/commands" },
      { label: "Anthropic · Commands across a typical workflow", url: "https://code.claude.com/docs/en/commands#commands-across-a-typical-workflow" },
      { label: "Anthropic · Bundled skills", url: "https://code.claude.com/docs/en/skills#bundled-skills" }
    ]
  },
  {
    id: "terminal-setup",
    category: "basics",
    level: "Cơ bản",
    title: "Thiết lập terminal một lần: /terminal-setup, /statusline, /config",
    summary: "Xuống dòng bằng Shift+Enter, luôn thấy context, branch và model trên status line, đổi setting bằng một câu mô tả.",
    intro: "Vài phút thiết lập ban đầu giúp mọi phiên sau dễ chịu hơn. /terminal-setup cài phím Shift+Enter để xuống dòng trong những terminal chưa hỗ trợ sẵn. /statusline tạo một thanh trạng thái chạy script trên máy bạn, hiển thị những gì bạn muốn luôn nhìn thấy như phần trăm context, branch Git hay model. /config mở bảng setting, còn skill /update-config sửa settings.json theo mô tả bằng lời, như cho phép một lệnh hay thêm biến môi trường.",
    benefit: "Status line hiện phần trăm context là cách rẻ nhất để biết lúc nào nên /compact hoặc /clear, thay vì đợi câu trả lời kém tập trung mới nhận ra. Hiện sẵn branch Git cũng tránh được một lỗi kinh điển: giao task cho Claude trong lúc đang đứng nhầm branch của ticket khác. Script status line chạy cục bộ nên không tốn token.",
    when: [
      "Lần đầu cài Claude Code trên máy mới, hoặc khi chuyển sang terminal khác như terminal tích hợp của VS Code.",
      "Hay mở nhiều phiên song song và cần biết ngay phiên nào đang ở repo nào, branch nào, còn bao nhiêu context.",
      "Muốn đổi một setting nhưng không nhớ key hay file nào: mô tả bằng lời với /update-config.",
      "Không cần /terminal-setup khi Shift+Enter đã xuống dòng được, như trên Windows Terminal 1.25 trở lên. Ctrl+J, hoặc gõ \\ rồi Enter, luôn xuống dòng ở mọi terminal."
    ],
    steps: [
      "Thử Shift+Enter trong ô nhập. Nếu nó gửi tin nhắn đi luôn và bạn đang dùng terminal của VS Code, Cursor, Zed hay Alacritty bản cũ, chạy /terminal-setup ngay trong terminal đó, không chạy trong tmux. Lệnh ghi keybinding vào cấu hình của terminal và giữ nguyên các binding sẵn có.",
      "Chạy /statusline kèm mô tả, ví dụ hiện thư mục, branch, model và phần trăm context. Claude Code tạo script trong ~/.claude/ và cập nhật settings; duyệt các lần sửa file khi được hỏi.",
      "Trên Windows, status line chạy qua Git Bash nếu máy có Git Bash, nếu không thì qua PowerShell. Viết đường dẫn trong command bằng dấu / thay vì \\. Muốn dùng script PowerShell, gọi qua powershell -NoProfile -File như ví dụ bên dưới.",
      "Mở /config để chỉnh các tùy chọn như theme, editor mode hay session recap. Đã biết key thì đặt thẳng, ví dụ /config theme=dark; gõ /config --help để xem các key được hỗ trợ.",
      "Với thay đổi trong settings.json như cho phép một lệnh, đặt biến môi trường hay thêm hook, dùng /update-config kèm mô tả. Đọc thay đổi Claude đề xuất trước khi duyệt, nhất là với file settings sẽ được commit cho cả team."
    ],
    examples: [
      { label: "Trong Claude Code · tạo status line", code: "/statusline hiện tên thư mục, branch Git, model và thanh phần trăm context; chuyển sang màu vàng khi context vượt 60%" },
      { label: "File · ~/.claude/settings.json trên Windows", code: "{\n  \"statusLine\": {\n    \"type\": \"command\",\n    \"command\": \"powershell -NoProfile -File C:/Users/<tên-bạn>/.claude/statusline.ps1\"\n  }\n}" },
      { label: "File · ~/.claude/statusline.ps1", code: "$data = $input | Out-String | ConvertFrom-Json\n$dir = Split-Path $data.cwd -Leaf\n$branch = git -C $data.cwd branch --show-current 2>$null\n$used = $data.context_window.used_percentage\n$ctx = if ($used) { \" | ctx $used%\" } else { \"\" }\nWrite-Host \"$dir | $branch | $($data.model.display_name)$ctx\"" },
      { label: "Trong Claude Code · đổi setting bằng lời", code: "/update-config cho phép chạy dotnet test và npm run lint mà không hỏi, chỉ áp dụng cho riêng tôi trong repo này" }
    ],
    tips: [
      "Status line chạy lại khi có câu trả lời mới, sau /compact hay khi đổi permission mode, và không gọi model. Muốn hiện đồng hồ hoặc dữ liệu thay đổi trong lúc phiên đang rảnh, thêm refreshInterval tính bằng giây.",
      "Thử script với một chuỗi JSON giả trước khi cắm vào settings. Script lỗi thường chỉ làm status line trống trơn mà không báo gì, và đường dẫn dùng dấu \\ là nguyên nhân hay gặp nhất trên Windows.",
      "Setting cá nhân như status line đặt ở ~/.claude/settings.json. Chỉ đưa vào .claude/settings.json những gì cả team cần, vì file này được commit.",
      "/keybindings mở file phím tắt. Muốn đảo vai trò, chẳng hạn Enter xuống dòng còn Shift+Enter gửi, map lại hai action chat:newline và chat:submit.",
      "Trong terminal tích hợp của VS Code, /terminal-setup còn tắt GPU acceleration để tránh chữ bị vỡ. Muốn bật lại, đặt terminal.integrated.gpuAcceleration về auto rồi reload cửa sổ."
    ],
    sources: [
      { label: "Anthropic · Enter multiline prompts", url: "https://code.claude.com/docs/en/terminal-config#enter-multiline-prompts" },
      { label: "Anthropic · Customize your status line", url: "https://code.claude.com/docs/en/statusline" },
      { label: "Anthropic · Status line trên Windows", url: "https://code.claude.com/docs/en/statusline#windows-configuration" }
    ]
  },
  {
    id: "stop-old-habits",
    category: "basics",
    level: "Trung cấp",
    title: "Bỏ những thói quen prompt đã lỗi thời",
    summary: "Nhiều mẹo từng cần thiết với model cũ nay khiến Claude làm thừa hoặc làm lệch trọng tâm.",
    intro: "Nhiều lời khuyên về coding agent ra đời khi model còn hay quên chỉ dẫn, cần được nhắc “suy nghĩ kỹ” và dễ cạn context window. Model hiện tại đọc code tốt, làm theo chỉ dẫn viết bình thường, có context tới 1 triệu token và tự nén hội thoại khi cần. Một số thói quen cũ vì thế không còn giúp gì, thậm chí phản tác dụng.",
    benefit: "Viết IMPORTANT ở mọi dòng khiến Claude áp dụng quy tắc quá tay ở chỗ không phù hợp. Dặn “đừng lười, làm đến khi xong” dễ dẫn tới làm thừa thay vì xử lý đúng chỗ bị kẹt. Bỏ những thói quen này giúp prompt ngắn hơn, CLAUDE.md gọn hơn và kết quả bám sát ý bạn hơn.",
    when: [
      "CLAUDE.md có nhiều dòng viết hoa, nhắc đi nhắc lại, hoặc mô tả kiến trúc mà Claude tự đọc được.",
      "Prompt mẫu của team vẫn mở đầu bằng “think step by step”, “be thorough”, “don't be lazy”.",
      "Team giao việc cho subagent với kỳ vọng nhận được câu trả lời “thông minh hơn”.",
      "Rà lại skill, hook và quy ước sau mỗi lần nâng cấp model hoặc Claude Code."
    ],
    steps: [
      "Thay emphasis bằng sự rõ ràng: một dòng viết thường, cụ thể là đủ. Nếu dòng đó vẫn bị bỏ qua, hoặc file quá dài, hoặc đó là luật không có ngoại lệ: rút gọn file hoặc chuyển thành hook.",
      "Thay “think hard” bằng effort. Dùng /effort high cho bug khó hay thay đổi schema, và ultrathink trong một prompt khi chỉ riêng lượt đó cần suy nghĩ sâu.",
      "Thay “keep going, don't stop” bằng một phép kiểm tra pass/fail. Claude tự chạy cho tới khi test xanh. Với việc chạy không ai theo dõi, dùng /goal hoặc Stop hook.",
      "Dùng subagent đúng mục đích: chạy song song, giữ output dài ngoài hội thoại chính, hoặc có một reviewer chưa thấy quá trình viết code. Cùng một task giao cho subagent không cho kết quả tốt hơn.",
      "Xóa phần mô tả kiến trúc và cấu trúc thư mục khỏi CLAUDE.md, rồi chạy /doctor prompt-audit để tìm những chỉ dẫn viết cho model đời cũ."
    ],
    examples: [
      { label: "Trước · dòng CLAUDE.md kiểu cũ", code: "IMPORTANT!!! ALWAYS run ALL tests before finishing. NEVER skip tests. THIS IS CRITICAL." },
      { label: "Sau · CLAUDE.md chỉ giữ thông tin cần biết", code: "- Test nhanh cho API: dotnet test tests/Api.Tests --filter \"Category!=Slow\"\n- Suite đầy đủ chạy trong CI; Stop hook trong .claude/settings.json chặn kết thúc lượt khi build lỗi" },
      { label: "Trong Claude Code · tìm chỉ dẫn lỗi thời", code: "/doctor prompt-audit" },
      { label: "Prompt · một lượt cần suy nghĩ sâu", code: "ultrathink: lỗi ghi trùng event chỉ xuất hiện khi hai worker cùng nhận một message retry. Liệt kê các interleaving có thể xảy ra giữa ShipmentEventConsumer và OutboxPublisher, chỉ ra interleaving nào dẫn tới ghi trùng và test nào tái hiện được." }
    ],
    tips: [
      "Bảng “What you can stop doing” trong best practices của Anthropic được cập nhật theo thế hệ model. Sau mỗi lần nâng cấp lớn, đọc lại để dọn prompt mẫu của team.",
      "Context window không còn là ràng buộc chính, nhưng /clear giữa các task vẫn đáng làm: context tập trung cho câu trả lời tốt hơn và rẻ hơn.",
      "“Be ambitious” là cụm hiếm hoi vẫn có tác dụng, vì nó nói về phạm vi, điều chỉ bạn biết, chứ không phải về mức suy nghĩ.",
      "Nếu Claude dừng giữa chừng, chỉ cần gõ continue. Không cần dặn trước bằng những câu đe dọa trong prompt."
    ],
    sources: [
      { label: "Anthropic · What you can stop doing", url: "https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing" },
      { label: "Anthropic · Audit your instruction files", url: "https://code.claude.com/docs/en/memory#audit-your-instruction-files" }
    ]
  },
  {
    id: "effort-model",
    category: "basics",
    level: "Trung cấp",
    title: "Chọn effort và model theo độ khó của việc",
    summary: "Tăng effort cho bug khó, hạ khi đang lặp nhanh, và dùng model nhỏ cho subagent làm việc đơn giản.",
    intro: "Effort là mức Claude cân nhắc trước khi trả lời, gồm low, medium, high, xhigh và max; mặc định là medium. Bạn đổi effort bằng /effort trong phiên, hoặc thêm ultrathink vào một prompt khi chỉ lượt đó cần suy nghĩ sâu. Model đổi bằng /model, và subagent có thể chạy model nhỏ hơn phiên chính.",
    benefit: "Effort cao giúp Claude xét thêm case biên và tự xác minh nhiều hơn, đúng thứ cần khi sửa bug trong code người khác viết hay đổi schema có nhiều nơi đọc. Đổi lại là thời gian và token. Chọn đúng mức giúp bạn không phải chờ lâu cho một lần đổi tên biến, và không nhận câu trả lời vội cho một race condition.",
    when: [
      "Tăng lên high hoặc xhigh: bug trong code lạ, flaky test, đổi schema cần tìm mọi nơi đọc dữ liệu cũ, logic tiền tệ hay múi giờ.",
      "Hạ xuống low: brainstorm, bản phác thảo đầu tiên, đổi tên qua vài file, những lượt bạn review ngay từng kết quả.",
      "Dùng max cho bài toán khó cần Claude tự làm lâu không có bạn, như săn lỗ hổng bảo mật. Với việc thường, max dễ nghĩ quá mức mà không tốt hơn high.",
      "Model nhỏ như Haiku hợp với subagent làm việc đơn giản: gom các file import một module, kiểm tra link trong tài liệu."
    ],
    steps: [
      "Bắt đầu ở mặc định. Chỉ đổi khi task tốn thời gian bất thường hoặc kết quả bỏ sót case biên, đừng đổi theo cảm giác.",
      "Trước một task khó, chạy /effort high rồi mới gửi prompt đầu tiên. Xong task, đưa về medium để các việc sau không tốn thêm.",
      "Gặp một câu hỏi khó giữa chuỗi việc thường, thêm ultrathink vào đúng prompt đó thay vì đổi cấu hình cả phiên.",
      "Với subagent tự định nghĩa trong .claude/agents/, đặt model: haiku cho việc tìm kiếm hay thống kê đơn giản.",
      "Sau vài ngày, chạy /usage để xem chi phí đang nằm ở đâu: model, subagent hay context dài. Điều chỉnh dựa trên số liệu đó."
    ],
    examples: [
      { label: "Trong Claude Code · tăng effort cho task khó", code: "/effort high" },
      { label: "Prompt · một lượt cần suy nghĩ sâu", code: "ultrathink: migration này đổi DeliveryDate từ datetime sang datetimeoffset. Tìm mọi nơi đọc cột này, kể cả stored procedure, report và job export CSV. Với từng nơi, nêu hành vi sau migration khi gặp dữ liệu cũ không có offset." },
      { label: "File · .claude/agents/import-finder.md", code: "---\nname: import-finder\ndescription: Liệt kê file tham chiếu tới một namespace, class hoặc module. Dùng khi cần đo phạm vi ảnh hưởng trước khi refactor.\ntools: Read, Grep, Glob\nmodel: haiku\n---\nTìm mọi file tham chiếu tới symbol được giao. Trả bảng gồm file, dòng và kiểu tham chiếu. Không đề xuất sửa." },
      { label: "Trong Claude Code · xem chi phí theo thành phần", code: "/usage" }
    ],
    tips: [
      "Đổi model giữa phiên làm mất prompt cache, nên lượt ngay sau đó chậm và tốn hơn. Chọn model từ đầu phiên thay vì đổi qua lại liên tục.",
      "Subagent không thông minh hơn phiên chính: mặc định nó chạy cùng model hoặc model nhỏ hơn. Giá trị của subagent là chạy song song và có context riêng.",
      "Alt+P (Option+P trên macOS) đổi model ngay trong ô nhập mà không mất prompt đang gõ dở.",
      "Skill có thể tự đặt effort qua trường effort trong frontmatter, chẳng hạn skill review bảo mật luôn chạy ở high."
    ],
    sources: [
      { label: "Anthropic · Change the model and effort", url: "https://code.claude.com/docs/en/best-practices#change-the-model-and-effort" },
      { label: "Anthropic · Adjust effort level", url: "https://code.claude.com/docs/en/model-config#adjust-effort-level" }
    ]
  },
  {
    id: "interview-spec",
    category: "workflows",
    level: "Trung cấp",
    title: "Để Claude phỏng vấn bạn trước khi viết spec",
    summary: "Biến một ý tưởng còn mơ hồ thành SPEC.md có tiêu chí nghiệm thu, rồi build ở một phiên mới.",
    intro: "Khi chính bạn chưa nghĩ hết yêu cầu, đừng cố viết một prompt hoàn hảo. Hãy yêu cầu Claude phỏng vấn bạn: nó hỏi lần lượt từng điểm chưa chốt, thường kèm các lựa chọn để bạn trả lời nhanh, cho tới khi đủ để viết spec. Kết quả là file SPEC.md đóng vai định nghĩa “thế nào là xong” cho cả lúc build lẫn lúc review.",
    benefit: "Với tính năng giới hạn tần suất gọi API tra cứu, những câu như “giới hạn theo API key hay theo người dùng?”, “request vượt ngưỡng trả 429 hay xếp hàng?”, “partner nội bộ có được miễn không?” thường chỉ lộ ra khi code đã xong. Phỏng vấn đưa chúng lên trước, lúc đổi ý vẫn còn miễn phí.",
    when: [
      "Tính năng mới mà ticket chỉ có một hai câu mô tả.",
      "Yêu cầu có nhiều lựa chọn hợp lý và bạn chưa rõ mình nghiêng về đâu.",
      "Cần một tài liệu để thống nhất với PO, QA hoặc team khác trước khi bắt tay làm.",
      "Không cần khi yêu cầu đã rõ và nằm gọn trong một file: một prompt cụ thể là đủ."
    ],
    steps: [
      "Mô tả mục tiêu ở mức bạn đang có và yêu cầu Claude phỏng vấn cho tới khi đủ để viết spec. Cho phép nó đọc repo trước để câu hỏi bám sát code hiện tại.",
      "Trả lời từng câu. Câu nào vượt quá thẩm quyền của bạn, đánh dấu “cần hỏi PO” thay vì đoán; Claude sẽ đưa vào mục câu hỏi mở.",
      "Yêu cầu spec gồm: phạm vi, ngoài phạm vi, hành vi theo từng tình huống kèm ví dụ request và response, case biên, tiêu chí nghiệm thu kiểm chứng được.",
      "Review SPEC.md và gửi cho người liên quan nếu cần. Sau đó /clear hoặc mở phiên mới rồi build từ spec: context sạch, chỉ còn định nghĩa “xong” đã viết ra.",
      "Khi build xong, dùng chính SPEC.md làm chuẩn review: mọi yêu cầu đã được hiện thực chưa, case biên đã có test chưa."
    ],
    examples: [
      { label: "Prompt · bắt đầu phỏng vấn", code: "Tôi muốn thêm rate limiting cho API tra cứu vận đơn công khai nhưng chưa nghĩ kỹ. Đọc cách API đang xác thực và các middleware hiện có, rồi phỏng vấn tôi từng câu một cho tới khi đủ để viết spec. Ưu tiên câu hỏi có sẵn lựa chọn. Cuối cùng ghi vào docs/specs/rate-limit.md." },
      { label: "File · khung SPEC.md", code: "# Rate limit cho API tra cứu\n## Phạm vi\n## Ngoài phạm vi\n## Hành vi\n| Tình huống | Request | Kết quả mong đợi |\n| --- | --- | --- |\n## Case biên\n## Tiêu chí nghiệm thu\n## Câu hỏi mở (cần PO trả lời)" },
      { label: "Prompt · build ở phiên mới", code: "Triển khai theo @docs/specs/rate-limit.md. Làm lần lượt từng tiêu chí nghiệm thu, mỗi tiêu chí có test riêng. Gặp điều spec chưa nói thì dừng lại hỏi, không tự quyết." }
    ],
    tips: [
      "Giữ spec ngắn và giàu ví dụ. Một bảng ba cột tình huống, request, kết quả thường rõ hơn ba trang văn xuôi.",
      "Đính spec vào PR. Reviewer đọc spec trước rồi mới đọc diff sẽ review nhanh và đúng trọng tâm hơn.",
      "Kỹ thuật này dùng được theo chiều ngược lại: dán một ticket người khác viết và yêu cầu Claude liệt kê câu hỏi cần làm rõ trước khi estimate.",
      "Nếu phỏng vấn kéo quá dài, cho phép Claude tự chọn mặc định hợp lý cho chi tiết nhỏ và chỉ hỏi những điểm ảnh hưởng tới contract hoặc dữ liệu."
    ],
    sources: [
      { label: "Anthropic · Brainstorm with Claude first", url: "https://code.claude.com/docs/en/best-practices#brainstorm-with-claude-first" }
    ]
  },
  {
    id: "verify-loop",
    category: "workflows",
    level: "Trung cấp",
    title: "Cho Claude một phép kiểm tra pass/fail",
    summary: "Test, build hay script so fixture giúp Claude tự đóng vòng lặp sửa lỗi và chứng minh việc đã xong.",
    intro: "Claude dừng khi công việc trông có vẻ đã xong. Nếu không có gì để chạy và nhận về kết quả đạt hay không đạt, “trông có vẻ xong” là tất cả những gì nó dựa vào, và bạn trở thành người chạy test thủ công. Phép kiểm tra có thể là test, exit code của build, linter, script so output với fixture, hay ảnh chụp trình duyệt đặt cạnh mockup.",
    benefit: "Có phép kiểm tra, Claude tự sửa, chạy, đọc lỗi và sửa tiếp mà không cần bạn ngồi xem. Với migration đổi kiểu cột, “chạy migration trên database dev và xác nhận schema khớp” biến một yêu cầu mơ hồ thành điều kiện kết thúc cụ thể. Cuối cùng bạn chỉ cần đọc bằng chứng thay vì tự chạy lại từ đầu.",
    when: [
      "Mọi task sửa code có test hoặc build để chạy. Đây nên là thói quen mặc định chứ không phải kỹ thuật đặc biệt.",
      "Task dài hoặc chạy nền mà bạn không theo dõi từng lượt: dùng /goal để một model khác kiểm tra điều kiện sau mỗi lượt.",
      "Điều kiện phải luôn đúng trong repo, như build sạch trước khi kết thúc lượt: chuyển thành Stop hook.",
      "Phần test không bắt được, như giao diện hay luồng end-to-end: dùng /verify để Claude build, chạy app và quan sát kết quả."
    ],
    steps: [
      "Với repo đã có test, mở đầu phiên bằng “chạy test trước”. Claude biết cách chạy suite, ước lượng được quy mô dự án và gần như chắc chắn sẽ chạy lại test sau khi sửa.",
      "Ghi phép kiểm tra vào prompt: “chạy ShipmentLookupTests sau khi sửa, tiếp tục cho tới khi xanh”. Lệnh hay dùng nhất nên có sẵn trong CLAUDE.md.",
      "Yêu cầu bằng chứng: lệnh đã chạy và output thật, không phải một câu “all tests pass”. Đọc output nhanh hơn tự chạy lại.",
      "Với việc dài, đặt /goal kèm điều kiện đo được và giới hạn, ví dụ “hoặc dừng sau 25 lượt”. Gõ /goal không tham số để xem trạng thái.",
      "Khi Claude báo xong một thay đổi có giao diện, chạy /verify để nó dựng app thật và kiểm tra hành vi, bắt những lỗi mà test và typecheck bỏ sót."
    ],
    examples: [
      { label: "Prompt · mở đầu phiên", code: "Chạy toàn bộ test của backend trước. Báo số test, thời gian chạy và những test đang fail sẵn trên main. Chưa sửa gì." },
      { label: "Prompt · kiểm tra ngay trong yêu cầu", code: "Thêm cột CarrierCode vào file export CSV. Sau khi sửa, chạy ShipmentExportTests và so file xuất với tests/fixtures/export-expected.csv. Tiếp tục tới khi cả hai khớp, rồi dán lệnh đã chạy và 20 dòng output cuối." },
      { label: "Trong Claude Code · đặt goal cho việc dài", code: "/goal mọi test trong tests/Api.Tests đều pass, dotnet build không có warning mới, không sửa file test hiện có; hoặc dừng sau 25 lượt" },
      { label: "Trong Claude Code · kiểm tra trên app thật", code: "/verify" }
    ],
    tips: [
      "Viết điều kiện /goal như thứ mà output của Claude chứng minh được: “dotnet test exit 0” chứ không phải “code sạch”. Bộ đánh giá chỉ đọc hội thoại, không tự chạy lệnh.",
      "Thêm ràng buộc “không sửa test hiện có” mỗi khi yêu cầu làm test xanh. Thiếu câu này, cách nhanh nhất để xanh đôi khi là nới lỏng assertion.",
      "Test chậm làm vòng lặp chậm. Ghi trong CLAUDE.md cách chạy một test file hoặc một category để Claude dùng trong lúc sửa; suite đầy đủ để chạy ở cuối.",
      "Phần cần sửa chưa có test? Viết test là bước đầu của task chứ không phải việc làm thêm. Với coding agent, chi phí viết test đã giảm đi rất nhiều."
    ],
    sources: [
      { label: "Anthropic · Give Claude a check to run", url: "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run" },
      { label: "Anthropic · Keep Claude working toward a goal", url: "https://code.claude.com/docs/en/goal" },
      { label: "Simon Willison · First run the tests", url: "https://simonwillison.net/guides/agentic-engineering-patterns/first-run-the-tests/" }
    ]
  },
  {
    id: "run-verify",
    category: "workflows",
    level: "Trung cấp",
    title: "Kiểm chứng trên app thật với /verify và /run",
    summary: "Xem thay đổi chạy trên app thật thay vì chỉ tin vào test xanh, và ghi lại cách dựng app để lần sau khỏi dò lại.",
    intro: "Ba bundled skill này đi cùng nhau. /verify build và chạy app để xác nhận một thay đổi làm đúng điều nó cần làm, không lùi về chạy test hay typecheck cho xong. /run dựng và điều khiển app để bạn tận mắt thấy thay đổi đang chạy. /run-skill-generator ghi lại công thức dựng app của repo thành một skill riêng trong .claude/skills/run-<tên>/, để /run, /verify và mọi agent khác làm theo thay vì tự dò lại mỗi lần.",
    benefit: "Test xanh chỉ chứng minh những gì test kiểm tra. Một endpoint trả đúng JSON trong integration test vẫn có thể hỏng khi chạy thật vì thiếu đăng ký DI trong Program.cs, hay vì Angular gọi nhầm base URL trong environment.ts. /verify bắt loại lỗi này bằng cách chạy đúng thứ người dùng sẽ chạy.",
    when: [
      "Thay đổi chạm tới cách app khởi động hoặc nối các phần với nhau: cấu hình, DI, routing, biến môi trường, migration.",
      "Claude báo xong một tính năng mà bạn chưa thấy nó chạy lần nào.",
      "Repo cần nhiều bước mới dựng được (SQL Server qua Docker, file appsettings.Local.json, seed dữ liệu): chạy /run-skill-generator một lần để Claude khỏi phải đoán.",
      "Không thay cho test tự động. /verify trả lời câu hỏi “lần này có chạy không”, còn regression test giữ cho nó tiếp tục chạy ở những lần sửa sau."
    ],
    steps: [
      "Chạy /verify ngay sau khi Claude báo xong một thay đổi. Không cần cài đặt trước: nó suy ra cách chạy từ loại dự án (CLI, server, giao diện web) và từ README, package.json hay Makefile.",
      "Khi phải tự dò cách dựng app, /verify ghi lại những gì hiệu quả vào .claude/skills/verify/SKILL.md ở gốc repo. Đọc lại rồi commit file đó; từ đó bản ghi này chạy thay cho /verify mặc định.",
      "Nếu repo cần nhiều hơn một lệnh khởi động chuẩn, chạy /run-skill-generator. Claude dựng app từ môi trường sạch, ghi lại lệnh cài đặt, biến môi trường và script khởi động, rồi lưu thành skill trong .claude/skills/run-<tên>/.",
      "Rà skill vừa tạo, bỏ mọi giá trị bí mật, rồi commit để cả team và các agent khác dùng chung. Chạy lại /run-skill-generator mỗi khi quy trình build hay khởi động thay đổi.",
      "Dùng /run khi chính bạn muốn xem app chạy, chẳng hạn để tự thao tác màn hình vừa sửa; dùng /verify khi muốn Claude tự kiểm chứng và báo lại kết quả."
    ],
    examples: [
      { label: "Trong Claude Code · kiểm chứng thay đổi vừa xong", code: "/verify" },
      { label: "Trong Claude Code · ghi lại cách dựng app một lần", code: "/run-skill-generator" },
      { label: "Prompt · nói rõ điều cần thấy khi chạy thật", code: "Dùng skill verify để kiểm chứng bộ lọc hãng vận chuyển vừa thêm: khởi động API và Angular dev server, mở danh sách vận đơn, chọn hãng GHN rồi reload trang. Xác nhận request có carrier=GHN, bảng chỉ còn vận đơn của GHN và bộ lọc vẫn còn sau reload. Báo lại lệnh đã chạy và những gì quan sát được." },
      { label: "File · nội dung nên có trong .claude/skills/run-shipment-app/SKILL.md", code: "---\nname: run-shipment-app\ndescription: Dựng SQL Server, API .NET và Angular để chạy thử app vận đơn trên máy local.\n---\n1. docker compose -f docker-compose.test.yml up -d   (SQL Server, cổng 14330)\n2. Nếu chưa có src/Api/appsettings.Local.json, copy từ appsettings.Local.example.json\n3. dotnet ef database update --project src/Infrastructure --startup-project src/Api\n4. dotnet run --project src/Api --launch-profile Local   (http://localhost:5080)\n5. cd web && npm ci && npm start   (http://localhost:4200, proxy /api sang 5080)\nSẵn sàng khi: GET http://localhost:5080/health trả 200." }
    ],
    tips: [
      "Khi lúc mở phiên repo đã có project skill tên verify hoặc simplify, hướng dẫn commit của Claude Code yêu cầu Claude chạy skill đó ngay trước mỗi commit, trừ thay đổi chỉ chạm docs hay test. Bản /verify được ghi ở gốc repo cũng tính, bản bundled thì không. Cần Claude Code v2.1.286 trở lên.",
      "Claude chỉ sửa file công thức khi nó dẫn một lần chạy đi sai, như một lệnh lỗi hay thiếu bước. Vì vậy commit file đó không sinh ra diff vụn ở mỗi phiên.",
      "Với giao diện web cần thao tác nhiều bước, đọc console và network, kết hợp với Claude in Chrome như trong bài kiểm thử qua giao diện thật.",
      "Dựng app nghĩa là chạy migration, seed dữ liệu và mở cổng mạng. Chỉ trỏ tới database local hoặc database test; đừng để connection string production trong file env mà công thức đọc."
    ],
    sources: [
      { label: "Anthropic · Run and verify your app", url: "https://code.claude.com/docs/en/skills#run-and-verify-your-app" },
      { label: "Anthropic · Run your checks before each commit", url: "https://code.claude.com/docs/en/skills#run-your-checks-before-each-commit" },
      { label: "Simon Willison · Agentic manual testing", url: "https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/" }
    ]
  },
  {
    id: "red-green-tdd",
    category: "workflows",
    level: "Trung cấp",
    title: "Tái hiện bug bằng một test đỏ",
    summary: "Chứng minh bug tồn tại trên code cũ rồi dùng chính test đó để kiểm tra bản sửa.",
    intro: "Red/green TDD bắt đầu bằng một test thể hiện hành vi mong muốn, chạy nó trên code hiện tại để thấy đỏ, rồi mới sửa cho tới khi xanh. Với coding agent, bước “thấy đỏ trước” là phần hay bị bỏ qua nhất mà lại quan trọng nhất. Dùng cách này khi bạn có input tái hiện ổn định và đã biết kết quả nào là đúng.",
    benefit: "Một test mới có thể xanh ngay từ đầu vì mock đã bỏ qua đúng đoạn code có lỗi. Nhìn thấy nó đỏ ở đúng assertion giúp reviewer tin rằng lần chạy xanh sau đó thực sự kiểm tra bản sửa, và bug sẽ không lặng lẽ quay lại ở lần refactor sau.",
    when: [
      "Bug có input tái hiện ổn định và đã biết kết quả đúng.",
      "Thêm hành vi mới có contract rõ ràng: status code, body, thông báo lỗi.",
      "Bug từng “được sửa” rồi quay lại: test đỏ là bằng chứng nó sẽ không quay lại lần nữa.",
      "Chưa phù hợp khi chính kết quả đúng còn đang tranh cãi. Chốt nghiệp vụ trước, hoặc dùng characterization test để ghi lại hành vi hiện tại."
    ],
    steps: [
      "Thu nhỏ bug report thành một cặp input và output. Trong ví dụ này, contract đã chốt: danh sách mã rỗng trả HTTP 200 và mảng rỗng.",
      "Chỉ giao bước viết test trước. Đọc output lần chạy đỏ. Nếu test fail vì thiếu SQL Server hay lỗi compile, xử lý điều kiện chạy rồi xác nhận lại rằng nó fail vì đúng lỗi nghiệp vụ.",
      "Cho Claude sửa implementation và chạy lại đúng test đó, sau đó chạy suite liên quan. So diff để chắc rằng assertion ban đầu vẫn giữ nguyên ý nghĩa. Lệnh VSTest bên dưới dùng tên class minh họa; thay bằng class thật và kiểm tra số test được chọn lớn hơn 0."
    ],
    examples: [
      { label: "Prompt · lượt đỏ", code: "Dùng red/green TDD. API tra cứu đang trả 500 với danh sách mã rỗng; contract yêu cầu 200 và []. Dùng test harness hiện có, thêm một integration test gọi đúng endpoint. Chỉ sửa test, chạy nó và trích nguyên assertion bị fail cùng kết quả thực tế." },
      { label: "Prompt · lượt xanh", code: "Sửa tối thiểu để input trên trả đúng contract. Giữ nguyên assertion về status và body. Chạy lại test vừa đỏ, sau đó chạy các ca một mã hợp lệ và mã không tồn tại. Báo lệnh đã chạy và kết quả của từng nhóm." },
      { label: "Terminal · ví dụ với VSTest", code: "dotnet test --filter \"FullyQualifiedName~ShipmentLookupTests\"" }
    ],
    tips: [
      "Cụm “dùng red/green TDD” đã đủ để Claude hiểu quy trình. Điều bạn cần nói thêm là input, kết quả đúng và test harness nên dùng.",
      "Yêu cầu trích nguyên assertion bị fail. Test đỏ vì lỗi compile hay thiếu connection string không chứng minh được gì về bug.",
      "Đọc diff của file test sau lượt xanh. Nếu assertion bị nới lỏng để pass, đó là sửa test chứ không phải sửa bug.",
      "Khi cần chứng minh cho reviewer, giữ test đỏ ở một commit riêng trước commit sửa: checkout commit đó là thấy test fail trên code cũ."
    ],
    sources: [
      { label: "Simon Willison · Red/green TDD", url: "https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/" },
      { label: "Microsoft · Lọc test với dotnet test", url: "https://learn.microsoft.com/en-us/dotnet/core/testing/selective-unit-tests" }
    ]
  },
  {
    id: "small-changes",
    category: "workflows",
    level: "Trung cấp",
    title: "Chia feature thành bước có thể review",
    summary: "Cắt feature thành những lát chạy được từ đầu đến cuối, mỗi lát trả lời một câu hỏi nghiệp vụ.",
    intro: "Một bước triển khai tốt cho coding agent kết thúc ở một hành vi mà người viết ticket có thể tự kiểm tra. Khi làm chức năng xuất CSV, bước đầu có thể chỉ là tải được file hai dòng qua endpoint thật. Sau đó mới tới dấu phẩy trong dữ liệu, Unicode, rồi khối lượng dữ liệu lớn.",
    benefit: "Phản hồi sớm có giá trị nhất khi vẫn còn rẻ để đổi hướng. Chỉ với hai vận đơn mẫu, team đã có thể phát hiện bộ phận vận hành cần mã tracking của carrier chứ không phải mã nội bộ. Phát hiện điều đó sau khi đã tối ưu export cho một triệu dòng thì phần lớn công sức phải làm lại.",
    when: [
      "Feature cần nhiều ngày hoặc chạm nhiều tầng, như export CSV từ query tới nút tải trên UI.",
      "Yêu cầu có thể thay đổi sau khi người dùng nhìn thấy bản đầu tiên.",
      "PR dự kiến lớn hơn mức reviewer đọc được trong một lần ngồi.",
      "Không cần chia khi thay đổi đã nhỏ và độc lập; chia quá vụn chỉ thêm việc merge và review."
    ],
    steps: [
      "Chuẩn bị một ví dụ đầu ra nhỏ đủ để bàn nghiệp vụ. Viết rõ cột, thứ tự và dữ liệu mẫu để reviewer so sánh bằng mắt hoặc bằng CSV parser.",
      "Yêu cầu Claude chia theo hành vi từ đầu đến cuối. Mỗi bước phải có cách chạy, dữ liệu đối chiếu và phạm vi diff; gom mọi thứ bắt buộc để ví dụ chạy được vào cùng một bước.",
      "Sau lát đầu, tự tải file hoặc chạy integration test. Chốt đúng cột rồi mới đưa thêm case như tên khách hàng chứa dấu phẩy. Trước một phần dễ xung đột, dừng ở một commit có thể review riêng."
    ],
    examples: [
      { label: "Prompt · cắt lát đầu tiên", code: "Tính năng xuất CSV cần hai cột trackingNumber và status theo đúng thứ tự. Dữ liệu mẫu: DEMO-1/Delivered và DEMO-2/InTransit. Chia công việc thành các lát chạy được qua endpoint thật. Đề xuất lát đầu đủ để tôi tải file và đọc đúng hai dòng này." },
      { label: "Prompt · nghiệm thu một lát", code: "Chỉ triển khai lát đầu đã duyệt. Đọc file kết quả bằng CSV parser trong test để kiểm tra tên cột, số bản ghi và hai mã mẫu. Liệt kê các trường hợp chưa xử lý để tôi quyết định lát tiếp theo." }
    ],
    tips: [
      "Mỗi lát nên đi xuyên các tầng (endpoint thật, dữ liệu thật) thay vì làm xong database rồi mới tới API. Lát dọc cho phản hồi nghiệp vụ sớm hơn lát ngang.",
      "Commit sau mỗi lát xanh. Checkpoint giúp quay lại trong phiên; commit giúp quay lại sau nhiều ngày và cho reviewer xem từng bước.",
      "Khi Claude đề xuất lát đầu quá lớn, yêu cầu cắt tiếp cho tới khi diff dự kiến chỉ còn vài trăm dòng.",
      "Ghi lát đã xong và lát tiếp theo vào ghi chú bàn giao hoặc PR description, để phiên sau tiếp tục đúng chỗ."
    ],
    sources: [
      { label: "Addy Osmani · My LLM coding workflow", url: "https://addyosmani.com/blog/ai-coding-workflow/" }
    ]
  },
  {
    id: "context-window",
    category: "context",
    level: "Trung cấp",
    title: "Giữ context gọn và chi phí hợp lý",
    summary: "Dọn hội thoại giữa các task, nén có chủ đích khi điều tra dài, và biết token đang đi đâu.",
    intro: "Context là toàn bộ những gì Claude thấy trong một lượt: system prompt, CLAUDE.md, các file đã đọc, output lệnh và lịch sử hội thoại. Model hiện tại có context tới 1 triệu token và tự nén khi gần đầy, nên hiếm khi bạn hết chỗ. Vấn đề thực tế nằm ở chỗ khác: mỗi request gửi lại toàn bộ hội thoại. Một phiên đã gom ba task không liên quan sẽ trả tiền đọc lại cả ba ở mọi lượt của task thứ tư, và câu trả lời cũng kém tập trung hơn.",
    benefit: "Kết quả đáng giữ nhất của một buổi điều tra đôi khi là giả thuyết đã bị loại. Nếu đã xác nhận lỗi lệch ngày xuất hiện trước khi ghi vào SQL Server, giữ đúng bằng chứng này khi nén giúp lượt sau tập trung vào khâu chuyển múi giờ ở API thay vì đào lại database.",
    when: [
      "Chuyển sang task không liên quan: /clear, có thể kèm tên để quay lại phiên cũ.",
      "Điều tra dài với nhiều log và giả thuyết, sắp bước sang giai đoạn mới: /compact kèm chỉ dẫn giữ lại gì.",
      "Chỉ một đoạn giữa hội thoại đã cũ: /rewind, chọn tin nhắn rồi chọn Summarize from here.",
      "Usage tăng bất thường: chạy /usage xem phần nào chiếm nhiều nhất trước khi đổi thói quen."
    ],
    steps: [
      "Chạy /context để xem thành phần đang chiếm chỗ: file đã đọc, output tool, MCP server, skill. Dùng /context all để thấy đầy đủ, kể cả các file CLAUDE.md đã nạp.",
      "Trước khi nén, ghi lại input tái hiện, kết quả quan sát được, điều đã loại trừ và phép thử kế tiếp. Với log dài, giữ đường dẫn và đoạn liên quan để mở lại khi cần.",
      "Chạy /compact kèm chỉ dẫn giữ lại những phát hiện cần thiết. Sau khi nén, hỏi lại điều đã xác nhận và việc còn mở; nếu thiếu chi tiết quyết định, mở lại test hoặc log gốc.",
      "Khi chuyển hẳn sang ticket khác, dùng /clear. Lệnh này miễn phí và giúp task sau không phải trả tiền cho lịch sử của task trước.",
      "Định kỳ xem /usage. Trên các gói Pro, Max, Team và Enterprise, lệnh này chia mức dùng theo skill, subagent, plugin, MCP server và cảnh báo các pattern như context dài hay cache miss."
    ],
    examples: [
      { label: "Trong Claude Code · xem mức sử dụng", code: "/context" },
      { label: "Trong Claude Code · giữ dấu vết điều tra", code: "/compact Giữ lại input tái hiện lỗi ngày giao, timestamp ở từng bước, tên test đang fail và bằng chứng đã loại trừ SQL Server. Tóm tắt các lần thử còn lại trong một đoạn. Kết thúc bằng phép thử tiếp theo." },
      { label: "Prompt · kiểm tra sau khi nén", code: "Giá trị ngày thay đổi lần đầu ở đâu? Dẫn test hoặc dòng log làm căn cứ. Nếu bản tóm tắt thiếu chứng cứ, nói rõ file cần mở lại trước khi sửa." },
      { label: "Trong Claude Code · chuyển task, lưu tên phiên cũ", code: "/clear dieu-tra-lech-ngay-giao" }
    ],
    tips: [
      "Sau khi nén, CLAUDE.md ở gốc, auto memory và kế hoạch của Plan Mode được nạp lại từ đĩa. Rule có paths và CLAUDE.md ở thư mục con chỉ quay lại khi Claude chạm vào file khớp. Quy tắc phải sống sót qua mọi lần nén nên đặt ở CLAUDE.md gốc.",
      "Trên phiên dài, /compact cũng là một request lớn vì phải đọc toàn bộ hội thoại để tóm tắt, nhất là khi cache đã hết hạn. Nếu không cần lịch sử, mở phiên mới rẻ hơn.",
      "Prompt cache kéo dài khoảng một giờ với gói subscription và năm phút với API key. Nghỉ trưa xong quay lại, lượt đầu sẽ tốn hơn; phiên trên 200K token để không quá lâu có thể đã được tự nén.",
      "MCP server đang kết nối luôn đưa tên tool và mô tả vào context, kể cả khi không dùng. Tắt server không cần trong /mcp.",
      "Việc đọc log dài, chạy suite đầy đủ hay tìm kiếm rộng có thể giao cho subagent, để output dài nằm trong context của nó thay vì hội thoại chính."
    ],
    sources: [
      { label: "Anthropic · Context window", url: "https://code.claude.com/docs/en/context-window" },
      { label: "Anthropic · Keep cost and context down", url: "https://code.claude.com/docs/en/best-practices#keep-cost-and-context-down" },
      { label: "Anthropic · Manage costs effectively", url: "https://code.claude.com/docs/en/costs" }
    ]
  },
  {
    id: "auto-memory",
    category: "context",
    level: "Trung cấp",
    title: "Để Claude tự ghi nhớ đúng điều cần nhớ",
    summary: "Phân biệt auto memory với CLAUDE.md, yêu cầu ghi nhớ có chủ đích và định kỳ dọn những gì Claude đã lưu.",
    intro: "Auto memory là ghi chú Claude tự viết cho chính nó qua các phiên: vai trò và sở thích của bạn, những lần bạn sửa cách làm, quyết định đang diễn ra mà code chưa thể hiện, nơi tìm thông tin ngoài repo. Ghi chú nằm trên máy bạn ở ~/.claude/projects/<project>/memory/, với file MEMORY.md làm mục lục được nạp ở đầu mỗi phiên. CLAUDE.md thì khác: do bạn viết, và cả team dùng chung qua Git.",
    benefit: "Bạn chỉ cần nói một lần “nhớ là integration test cần Redis local ở port 6380”, các phiên sau Claude tự biết mà không phải thêm vào file chung của team. Ngược lại, khi biết memory đã lưu gì, bạn tránh được cảnh Claude cứ làm theo một sở thích cũ bạn đã bỏ từ lâu.",
    when: [
      "Sở thích làm việc của riêng bạn: trả lời ngắn, luôn dùng pnpm, chạy test liên quan trước khi đề xuất commit.",
      "Bối cảnh tạm thời mà code chưa thể hiện: đang freeze release, đang migrate dần sang API v2.",
      "Điều cả team cần biết thì không để trong memory: yêu cầu “thêm vào CLAUDE.md” để nó đi qua review.",
      "Claude cứ làm theo một quy ước bạn đã bỏ: mở /memory để tìm và sửa ghi chú cũ."
    ],
    steps: [
      "Mở /memory để kiểm tra auto memory đang bật. Ở đây bạn cũng thấy các file CLAUDE.md, CLAUDE.local.md theo từng phạm vi và mở được thư mục memory.",
      "Khi muốn Claude nhớ điều gì, nói rõ: “nhớ rằng…”. Claude sẽ lưu vào auto memory. Muốn đưa vào quy ước chung, nói “thêm điều này vào CLAUDE.md” thay vì “nhớ”.",
      "Để ý các dòng “Saved n memories” hoặc “Recalled n memories”: đó là lúc Claude ghi hoặc đọc memory. Muốn biết vừa lưu gì, hỏi thẳng hoặc mở file ra xem.",
      "Định kỳ mở thư mục memory và xóa ghi chú lỗi thời. Đây là file Markdown thường, sửa tay được; mỗi ghi chú có trường modified cho biết lần cập nhật cuối.",
      "Với repo cần tắt auto memory, như repo của khách hàng có quy định riêng, đặt autoMemoryEnabled thành false trong settings của project."
    ],
    examples: [
      { label: "Prompt · ghi nhớ sở thích cá nhân", code: "Nhớ rằng với repo này, tôi muốn bạn chạy test liên quan trước khi đề xuất commit và tóm tắt kết quả trong tối đa năm dòng." },
      { label: "Prompt · đưa vào quy ước chung", code: "Thêm vào CLAUDE.md, mục Gotchas: integration test cần Redis local ở port 6380, khởi động bằng docker compose -f docker-compose.test.yml up -d redis." },
      { label: "Prompt · rà lại memory", code: "Liệt kê những gì bạn đang nhớ về dự án này trong auto memory. Đánh dấu mục nào có vẻ đã lỗi thời so với code và git log hiện tại, đề xuất xóa hoặc sửa từng mục." },
      { label: "File · .claude/settings.json (tắt cho một project)", code: "{\n  \"autoMemoryEnabled\": false\n}" }
    ],
    tips: [
      "Auto memory chỉ nằm trên máy bạn, không đồng bộ sang máy khác hay môi trường cloud. Đừng dựa vào nó cho thông tin cả team phải có.",
      "Chỉ 200 dòng hoặc 25KB đầu của MEMORY.md được nạp lúc khởi động; các file chủ đề chi tiết chỉ được đọc khi cần. Mục lục gọn giúp Claude tìm đúng ghi chú.",
      "Claude không lưu những gì tự suy ra được từ code hay git history, cũng không lưu điều CLAUDE.md đã nói. Thấy memory chứa kiến trúc hay đường dẫn file thì có thể xóa.",
      "Mọi worktree của cùng một repo dùng chung một thư mục memory, nên ghi chú từ phiên ở worktree này cũng có mặt ở worktree khác."
    ],
    sources: [
      { label: "Anthropic · Auto memory", url: "https://code.claude.com/docs/en/memory#auto-memory" },
      { label: "Anthropic · CLAUDE.md vs auto memory", url: "https://code.claude.com/docs/en/memory#claude-md-vs-auto-memory" }
    ]
  },
  {
    id: "research-subagent",
    category: "context",
    level: "Trung cấp",
    title: "Giao phần tra cứu cho subagent",
    summary: "Tách một câu hỏi khảo sát repo cho Explore và nhận lại bằng chứng đủ để quyết định.",
    intro: "Explore là subagent chỉ đọc, được tối ưu cho việc tìm kiếm và phân tích codebase. Claude tự giao việc cho Explore khi cần dò rộng, nhưng bạn cũng có thể chủ động giao một câu hỏi có phạm vi rõ như “ETA trên màn hình lấy từ đâu?”. Phần đọc file diễn ra trong context riêng của subagent; phiên chính chỉ nhận bản tổng hợp và tiếp tục bàn về nghiệp vụ.",
    benefit: "Một kết quả có phân vai rõ giúp bạn tránh sửa nhầm nơi chỉ hiển thị dữ liệu. Nếu ETA từ carrier được ưu tiên khi có giá trị, chỗ cần xem đầu tiên là logic chọn nguồn, dù chuỗi “ETA” xuất hiện nhiều nhất trong các component giao diện.",
    when: [
      "Câu hỏi cần dò nhiều nơi trong repo mà bạn chỉ cần kết luận, không cần xem từng file.",
      "Muốn chạy song song vài hướng khảo sát độc lập, như luồng ETA và luồng thông báo trễ hàng.",
      "Output dài như danh sách mọi nơi dùng một API cũ, không nên nằm mãi trong hội thoại chính.",
      "Không nên dùng khi chỉ cần mở một file đã biết: subagent phải thu thập lại bối cảnh nên có thể chậm hơn bạn tự làm."
    ],
    steps: [
      "Chia câu hỏi theo quyết định sắp đưa ra. Giao phạm vi cụ thể, như luồng hiển thị ETA ở trang chi tiết vận đơn, và nêu những phần còn chưa biết.",
      "Quy định đầu ra ngắn gồm nơi tính, nơi lưu, nơi ưu tiên nguồn và nơi hiển thị. Mỗi kết luận cần file, symbol và một dấu hiệu kiểm tra được.",
      "Ở phiên chính, mở lại file quyết định thứ tự ưu tiên và một test liên quan. Nếu hai nguồn cho hai giờ khác nhau, kiểm chứng bằng một fixture trước khi đề xuất sửa."
    ],
    examples: [
      { label: "Prompt · giao phần khảo sát", code: "Dùng Explore subagent khảo sát cách trang chi tiết vận đơn chọn ETA. Tìm ba trường hợp: có ETA từ carrier, chỉ có ETA nội bộ, thiếu cả hai. Trả bảng điều kiện, nguồn giờ, file và symbol. Phân biệt nhánh có test với nhánh chỉ suy ra từ code; chỉ đọc repo." },
      { label: "Prompt · khảo sát song song", code: "Dùng hai subagent chạy song song: một cái liệt kê mọi nơi gọi CarrierClient.GetEtaAsync, một cái liệt kê mọi nơi đọc cột Shipments.EstimatedArrival. Mỗi cái trả tối đa 15 dòng gồm file, symbol, mục đích. Sau đó tổng hợp các điểm hai danh sách giao nhau." },
      { label: "Prompt · kiểm chứng ở phiên chính", code: "Mở lại đoạn chọn ETA mà Explore vừa dẫn. Với ví dụ carrier báo 11:00 còn hệ thống dự tính 12:00 cùng múi giờ, theo code hiện tại UI nhận giờ nào? Dẫn nhánh điều kiện và test có thể xác nhận." }
    ],
    tips: [
      "Explore không nạp CLAUDE.md để chạy nhanh và rẻ. Nếu quy ước dự án ảnh hưởng tới câu trả lời, nêu thẳng trong yêu cầu.",
      "Yêu cầu bản tổng hợp ngắn có cấu trúc. Hai mươi kết quả dài trả về vẫn làm đầy context chính như thường.",
      "Mỗi subagent tốn token riêng. Xem /usage để biết loại subagent nào thực sự đáng tiền.",
      "Kết luận của subagent là manh mối, chưa phải bằng chứng cuối cùng. Mở lại file quyết định ở phiên chính trước khi sửa."
    ],
    sources: [
      { label: "Anthropic · Built-in subagents", url: "https://code.claude.com/docs/en/sub-agents#built-in-subagents" },
      { label: "Anthropic · Know what subagents cost", url: "https://code.claude.com/docs/en/best-practices#know-what-subagents-cost" }
    ]
  },
  {
    id: "parallel-commands",
    category: "context",
    level: "Trung cấp",
    title: "Tách việc phụ bằng /subtask, /fork và /background",
    summary: "Chọn lệnh theo một câu hỏi: kết quả cần quay về phiên này, hay việc đó nên chạy thành phiên riêng?",
    intro: "Đang làm dở một task mà nảy ra việc phụ, như viết test cho phần vừa sửa hay điều tra một test chập chờn, bạn có mấy lựa chọn khác nhau. /subtask giao việc cho một forked subagent thừa hưởng toàn bộ hội thoại, chạy nền và gửi kết quả về phiên hiện tại. /fork sao chép hội thoại thành một phiên nền độc lập, chạy song song với phiên này. /background chuyển chính phiên hiện tại ra chạy nền để giải phóng terminal. /tasks liệt kê mọi việc đang chạy nền trong phiên để bạn xem, mở hoặc dừng.",
    benefit: "Chọn sai lệnh tốn kém theo hai kiểu. Giao cho một subagent mới việc cần nhiều bối cảnh thì nó phải đọc lại mọi thứ từ đầu. Còn để một việc phụ dài chạy ngay trong hội thoại chính thì log, output test và các lần thử của nó nằm lại trong context ở mọi lượt sau. Forked subagent dùng chung prompt cache với phiên cha nên rẻ hơn subagent mới khi cần cùng bối cảnh, và chỉ có kết quả cuối quay về.",
    when: [
      "Việc phụ cần hiểu những gì đã bàn và kết quả nên quay về phiên này: /subtask, ví dụ viết unit test cho phần parser vừa sửa trong lúc bạn làm tiếp phần API.",
      "Muốn tách hẳn một hướng ra phiên riêng, có commit và PR riêng, trong khi phiên này làm việc khác: /fork kèm prompt.",
      "Phiên hiện tại sắp chạy lâu, như cả suite test kèm sửa lỗi, mà bạn cần terminal cho việc khác: /background.",
      "Chỉ cần hỏi lại điều đã có trong hội thoại thì /btw là đủ; muốn tự mình thử một hướng khác thì dùng /branch. Đừng tách những sửa nhỏ: công khởi động và theo dõi lớn hơn phần việc."
    ],
    steps: [
      "Tự hỏi hai câu: kết quả có cần quay về phiên này không, và việc đó có sửa cùng file với bạn không. Cần quay về thì dùng /subtask; tách hẳn thì dùng /fork; muốn rảnh tay khỏi chính phiên này thì dùng /background.",
      "Với /subtask, viết task cụ thể kèm đầu ra mong muốn. Fork hiện trong một panel dưới ô nhập: mũi tên để chọn, Enter để mở transcript và gửi thêm chỉ dẫn, x để dừng. Khi xong, kết quả đến như một tin nhắn trong hội thoại chính.",
      "Với /fork, truyền prompt để bản sao bắt đầu làm ngay. Bản sao mang theo model, permission mode, effort và các quyền đã cấp trong phiên. Claude Code yêu cầu nó tạo worktree riêng trước khi sửa code, nên nó không giẫm lên file bạn đang mở.",
      "Theo dõi việc nền bằng /tasks trong phiên, hoặc chạy claude agents từ shell để xem mọi phiên đang chạy nền trên máy và phiên nào đang chờ bạn trả lời. Agent view vẫn đang ở dạng research preview.",
      "Khi kết quả về, đọc như đọc PR của người khác: chạy lại test liên quan và xem diff trước khi ghép vào việc chính."
    ],
    examples: [
      { label: "Trong Claude Code · việc phụ có kết quả quay về", code: "/subtask viết unit test cho ShipmentStatusParser với các trạng thái carrier trong fixtures/carrier-status.json, chạy dotnet test tests/Api.Tests --filter ShipmentStatusParserTests và báo test nào fail kèm lý do. Không sửa code production." },
      { label: "Trong Claude Code · tách một hướng thành phiên riêng", code: "/fork thử thay polling ETA bằng SignalR cho trang chi tiết vận đơn trên một branch mới. Chỉ làm bản spike tối thiểu, commit, mở draft PR và ghi rõ những gì chưa xử lý." },
      { label: "Trong Claude Code · đẩy phiên ra nền rồi làm việc khác", code: "/bg chạy toàn bộ tests/Api.Tests, sửa các test fail do đổi DeliveryDate sang datetimeoffset, không nới lỏng assertion nào" },
      { label: "Terminal · xem mọi phiên đang chạy nền", code: "claude agents" },
      { label: "Trong Claude Code · xem và dừng việc nền của phiên", code: "/tasks" }
    ],
    tips: [
      "Phiên được chuyển ra nền bằng /background vẫn sửa file ngay trong thư mục cũ, không tự sang worktree. Trong lúc nó chạy, đừng sửa cùng những file đó ở terminal khác.",
      "Fork tạo bởi /subtask làm việc trong cùng checkout với bạn. Giao cho nó việc ít đụng tới file bạn đang sửa, như viết test mới hay điều tra chỉ đọc.",
      "Đang xem câu trả lời của /btw mà muốn đi tiếp với tool thật, nhấn f để biến câu hỏi đó thành một fork chạy nền.",
      "Mỗi phiên và subagent chạy song song đều tiêu usage riêng. Ba việc nhỏ làm tuần tự trong một phiên tốt thường rẻ hơn ba phiên nền.",
      "Nếu agent view bị tắt trong settings, /subtask không có và /fork sẽ tạo forked subagent thay vì phiên nền. Thấy lệnh chạy khác với mô tả ở đây thì kiểm tra điều này trước."
    ],
    sources: [
      { label: "Anthropic · Run agents in parallel", url: "https://code.claude.com/docs/en/agents" },
      { label: "Anthropic · Fork the current conversation", url: "https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation" },
      { label: "Anthropic · Send or copy a session to the background", url: "https://code.claude.com/docs/en/agent-view#send-or-copy-a-session-to-the-background" }
    ]
  },
  {
    id: "spec-review",
    category: "context",
    level: "Trung cấp",
    title: "Review diff dựa trên yêu cầu",
    summary: "Buộc mỗi nhận xét trong code review gắn với một hành vi, một vị trí trong diff và cách kiểm tra.",
    intro: "Review theo acceptance criteria là đọc thay đổi từ góc nhìn của người sẽ dùng tính năng, thay vì săn lỗi chung chung. Cách này đặc biệt hiệu quả khi implementation trông đúng ở happy path nhưng yêu cầu còn nhắc tới reload, xóa dữ liệu hay hỗ trợ client cũ.",
    benefit: "Một finding như “sau khi xóa bộ lọc rồi reload, trạng thái cũ quay lại vì localStorage vẫn còn key” cho người viết PR đủ thông tin để kiểm tra trong vài phút. Họ cũng hiểu vì sao nhận xét đó đáng ưu tiên hơn việc đổi tên biến.",
    when: [
      "PR hiện thực một ticket có acceptance criteria rõ ràng hoặc có SPEC.md.",
      "Implementation trông đúng ở happy path nhưng yêu cầu nhắc tới reload, xóa dữ liệu hay client cũ.",
      "Bạn review PR do agent tạo và cần biết nó đã làm đủ yêu cầu hay chưa.",
      "Khi chỉ muốn tìm bug nói chung mà không có spec, /code-review phù hợp hơn."
    ],
    steps: [
      "Xác định đúng phạm vi trước khi review. Với PR đã commit, so từ merge base của base branch tới HEAD; với thay đổi local, xem cả git diff, git diff --cached và file mới trong git status.",
      "Đưa từng tiêu chí ở dạng quan sát được. Giao Claude chứng minh bằng nhánh code và test; cho phép trả lời “chưa đủ bằng chứng” nếu chỉ suy ra từ tên hàm.",
      "Chọn finding nghiêm trọng nhất và tự làm lại các bước trên branch. Nếu hành vi đúng nhưng chưa có test bảo vệ, ghi nhận là khoảng trống kiểm thử để người viết quyết định."
    ],
    examples: [
      { label: "Terminal · PR có base là origin/main", code: "git diff --stat origin/main...HEAD" },
      { label: "Prompt · review độc lập", code: "Dùng một subagent review PR so với base đã xác nhận. Tiêu chí 1: chọn Delivered rồi reload thì bộ lọc còn. Tiêu chí 2: bấm Xóa lọc rồi reload thì thấy toàn bộ vận đơn. Với từng tiêu chí, dẫn nhánh đọc/ghi trạng thái, test tương ứng và một thao tác để tự xác minh. Chỉ ghi finding khi nêu được ảnh hưởng; bỏ qua style." },
      { label: "Prompt · kiểm chứng một finding", code: "Lấy finding có ảnh hưởng lớn nhất. Tìm dấu hiệu có thể bác bỏ nó, chẳng hạn một lớp khác đã xóa key trước khi component khởi tạo. Báo kết quả quan sát được và cập nhật kết luận." }
    ],
    tips: [
      "Luôn thêm “bỏ qua style” vào yêu cầu review. Reviewer được bảo đi tìm vấn đề sẽ luôn tìm ra thứ gì đó; sửa mọi finding dễ dẫn tới thêm abstraction và test cho case không thể xảy ra.",
      "Giao review cho một subagent hoặc phiên khác chưa thấy quá trình viết code. Người viết thường bị chính lập luận đã sinh ra code thuyết phục.",
      "Xếp finding theo ảnh hưởng tới người dùng, không theo thứ tự file. Người đọc ba finding đầu là quyết định được có merge hay không.",
      "Khi tiêu chí đã nằm trong SPEC.md, trỏ thẳng tới file đó bằng @ thay vì chép lại vào prompt."
    ],
    sources: [
      { label: "Anthropic · Review against your spec", url: "https://code.claude.com/docs/en/best-practices#review-against-your-spec" },
      { label: "Git · So sánh các revision bằng git diff", url: "https://git-scm.com/docs/git-diff" }
    ]
  },
  {
    id: "independent-review",
    category: "context",
    level: "Trung cấp",
    title: "Tự review trước khi mở PR với /code-review",
    summary: "Để một reviewer chưa thấy quá trình viết code đọc diff, rồi tự kiểm chứng trước khi nhờ đồng nghiệp.",
    intro: "/code-review chạy review trong một subagent mới, không đọc cuộc hội thoại đã sinh ra code, nên không bị lập luận của người viết dẫn dắt. Mặc định nó đọc các commit chưa push cùng thay đổi chưa commit; bạn cũng có thể trỏ tới một PR, một range commit hay một thư mục. Đi kèm còn có /security-review để tìm lỗ hổng bảo mật và /simplify để dọn code.",
    benefit: "Mở PR với hàng trăm dòng agent viết mà bạn chưa tự kiểm chứng là đẩy phần việc thật sang reviewer. Một vòng /code-review bắt được bug logic, case null bị bỏ quên hay điều kiện bị đảo trước khi đồng nghiệp phải đọc, và bạn mở PR kèm bằng chứng đã kiểm tra.",
    when: [
      "Trước mỗi PR mà Claude viết phần lớn code, nhất là PR chạm logic nghiệp vụ hoặc dữ liệu.",
      "Sau một lần refactor lớn, để có góc nhìn độc lập về việc hành vi có bị thay đổi không.",
      "Thay đổi chạm xác thực, phân quyền, input người dùng hay truy vấn database: chạy thêm /security-review.",
      "Không thay cho review của đồng nghiệp: nó lọc lỗi trước, con người vẫn là người quyết định merge."
    ],
    steps: [
      "Chạy /code-review không tham số để review branch hiện tại cùng thay đổi chưa commit. Muốn review phạm vi khác, thêm target: số PR, main...feature, HEAD~5..HEAD hoặc một thư mục.",
      "Chọn effort theo mục đích: /code-review low chỉ báo những finding chắc chắn nhất, ít false positive; high mở rộng phạm vi khi thay đổi rủi ro.",
      "Đọc từng finding và tự kiểm chứng finding quan trọng nhất trên branch. Finding nào không tái hiện được thì ghi lại lý do bỏ qua.",
      "Muốn Claude sửa luôn, thêm --fix. Review chạy nền ghi thẳng vào working tree, nằm ngoài checkpoint, nên commit trước khi chạy để dễ hoàn tác bằng Git.",
      "Với thay đổi nhạy cảm, chạy thêm /security-review; khi đã ổn về tính đúng đắn, chạy /simplify để dọn code. Bài “Dọn code bằng /simplify, rà bảo mật bằng /security-review” hướng dẫn chi tiết hai lệnh này."
    ],
    examples: [
      { label: "Trong Claude Code · review branch hiện tại", code: "/code-review" },
      { label: "Trong Claude Code · review một PR với effort cao", code: "/code-review high 1234" },
      { label: "Trong Claude Code · review và sửa trong một thư mục", code: "/code-review --fix src/Api/Shipments" },
      { label: "File · .claude/agents/spec-reviewer.md", code: "---\nname: spec-reviewer\ndescription: Review thay đổi so với spec đã duyệt. Dùng sau khi hiện thực xong một tính năng, trước khi mở PR.\ntools: Read, Grep, Glob\n---\nBạn review code do người khác viết. So các file thay đổi với spec được giao, kiểm tra mọi yêu cầu đã được hiện thực và case biên đã có test.\nChỉ báo khoảng trống ảnh hưởng tới tính đúng đắn, bỏ qua style. Mỗi finding nêu file, dòng và một input cho thấy vấn đề." }
    ],
    tips: [
      "Subagent chỉ có Read, Grep, Glob thì không thể sửa gì. Giới hạn này do Claude Code cưỡng chế, không phụ thuộc lời dặn trong prompt.",
      "Phiên thứ hai cũng là một reviewer độc lập dễ có: phiên A viết code, phiên B review @file vừa sửa, bạn mang finding về phiên A.",
      "Trong PR description, ghi rõ bạn đã kiểm chứng những gì: lệnh test đã chạy, thao tác thủ công, ảnh chụp. Đó là cách cho reviewer biết thời gian của họ không bị lãng phí.",
      "/code-review có đọc CLAUDE.md. Quy ước review riêng như “mọi endpoint mới phải có trong openapi.yaml” nên nằm ở CLAUDE.md hoặc rule để reviewer cũng thấy.",
      "Với PR lớn hoặc rủi ro cao, /code-review ultra chạy review nhiều agent trên cloud và xác minh từng finding trước khi báo. Lệnh cần đăng nhập tài khoản claude.ai; gói Pro, Max và Ultra có 3 lần chạy miễn phí, sau đó tính vào usage credits."
    ],
    sources: [
      { label: "Anthropic · Review locally with /code-review", url: "https://code.claude.com/docs/en/code-review-local" },
      { label: "Anthropic · Find bugs with ultrareview", url: "https://code.claude.com/docs/en/ultrareview" },
      { label: "Anthropic · Know what subagents cost", url: "https://code.claude.com/docs/en/best-practices#know-what-subagents-cost" },
      { label: "Simon Willison · Anti-patterns: things to avoid", url: "https://simonwillison.net/guides/agentic-engineering-patterns/anti-patterns/" }
    ]
  },
  {
    id: "simplify-security",
    category: "context",
    level: "Trung cấp",
    title: "Dọn code bằng /simplify, rà bảo mật bằng /security-review",
    summary: "Hai lượt rà bổ sung cho /code-review: một lượt làm code gọn hơn, một lượt tìm lỗ hổng trước khi mở PR.",
    intro: "/code-review tìm bug về tính đúng đắn, còn hai lệnh này nhìn diff từ góc khác. /simplify chạy song song bốn agent rà phần code vừa đổi: có tái dùng được helper sẵn có không, chỗ nào làm đơn giản hơn được, chỗ nào chạy kém hiệu quả, và thay đổi có đặt đúng tầng abstraction không. Sau đó nó sửa luôn. /security-review đọc diff giữa branch hiện tại và default branch trên origin, tìm các rủi ro như injection, lỗi xác thực và phân quyền, lộ dữ liệu, rồi giải thích từng vấn đề.",
    benefit: "Code do agent viết thường chạy đúng nhưng dài: tự viết lại hàm format ngày mà repo đã có, thêm một lớp wrapper không ai cần, gọi database trong vòng lặp. Reviewer gặp những thứ này phải comment từng chỗ. Một lượt /simplify trước khi mở PR dọn phần lớn chúng đi. Còn /security-review đưa bước rà bảo mật vào vòng làm việc hằng ngày, lúc lỗ hổng còn rẻ để sửa nhất.",
    when: [
      "/simplify: tính năng đã chạy đúng và test đã xanh, giờ muốn diff gọn lại trước khi nhờ người khác review.",
      "/security-review: thay đổi chạm xác thực, phân quyền, input người dùng, câu truy vấn SQL, upload file hay gọi ra hệ thống ngoài.",
      "Trước khi mở một PR lớn mà Claude viết phần nhiều, chạy lần lượt /code-review, /simplify rồi /security-review.",
      "Đừng dùng /simplify để tìm bug vì nó không xét đúng sai. /security-review cũng chỉ xem thay đổi trên branch, không thay cho việc quét cả repo hay công cụ static analysis trong CI."
    ],
    steps: [
      "Chạy /code-review và sửa xong bug trước. Dọn code trên một bản còn lỗi chỉ làm diff khó đọc hơn.",
      "Commit trước khi chạy /simplify, vì nó sửa thẳng vào working tree. Không truyền gì thì nó rà phần code vừa đổi; truyền đường dẫn hoặc số PR để giới hạn phạm vi.",
      "Đọc diff mà /simplify tạo ra như đọc PR của đồng nghiệp. Giữ những chỗ làm code dễ đọc hơn, hoàn tác chỗ đổi hành vi hoặc gộp code quá tay, rồi chạy lại test.",
      "Chạy /security-review. Lệnh so branch hiện tại với default branch trên origin, nên repo cần có remote origin và ref origin/HEAD. Với mỗi finding, yêu cầu Claude chỉ ra đường đi của dữ liệu từ input tới chỗ nguy hiểm và một request cụ thể khai thác được, rồi mới sửa.",
      "Sửa xong thì viết test cho chính lỗ hổng đó, ví dụ user của khách A gọi vận đơn của khách B phải nhận 404, để nó không quay lại."
    ],
    examples: [
      { label: "Trong Claude Code · dọn phần vừa sửa", code: "/simplify" },
      { label: "Trong Claude Code · dọn trong một thư mục", code: "/simplify src/Api/Shipments" },
      { label: "Trong Claude Code · rà bảo mật cho branch", code: "/security-review" },
      { label: "Prompt · kiểm chứng một finding bảo mật", code: "Lấy finding về IDOR ở endpoint GET /api/shipments/{id}. Chứng minh bằng một request cụ thể: user của khách A có đọc được vận đơn của khách B không? Dẫn chỗ lấy customerId từ token và câu query trong ShipmentRepository. Nếu đúng là lỗ hổng, viết integration test tái hiện trước rồi mới sửa." },
      { label: "Terminal · khi /security-review báo thiếu origin/HEAD", code: "git fetch origin\ngit remote set-head origin --auto" }
    ],
    tips: [
      "Bài viết và ghi chú cũ có thể tả /simplify là lệnh tìm bug và tự sửa: đó là tên cũ của /code-review trước bản v2.1.147. /simplify hiện nay chỉ dọn code. Script cũ dùng /simplify để tìm bug nên đổi sang /code-review --fix.",
      "Ở effort cao, /code-review cũng góp ý dọn code. Nhưng /simplify chỉ tập trung vào việc đó và sửa luôn, nên hợp với lượt hoàn thiện cuối cùng.",
      "Có thể tùy biến /security-review: chép file security-review.md từ repo claude-code-security-review của Anthropic vào .claude/commands/, rồi thêm quy định riêng như cách lọc false positive hay quy tắc không log dữ liệu khách hàng.",
      "Muốn Claude tự rà bảo mật ngay trong lúc viết, cài plugin security-guidance từ marketplace chính thức. Plugin kiểm tra ở mỗi lần sửa file, cuối mỗi lượt và mỗi lần Claude commit; /security-review là lượt rà theo yêu cầu, bổ sung cho nó.",
      "Kết quả rà bảo mật là manh mối chứ chưa phải kết luận, và model có thể bỏ sót. Vẫn giữ static analysis và dependency scanner trong pipeline Azure DevOps."
    ],
    sources: [
      { label: "Anthropic · Commands", url: "https://code.claude.com/docs/en/commands" },
      { label: "Anthropic Blog · Automate security reviews with Claude Code", url: "https://claude.com/blog/automate-security-reviews-with-claude-code" },
      { label: "Anthropic · How this fits with other security tools", url: "https://code.claude.com/docs/en/security-guidance#how-this-fits-with-other-security-tools" },
      { label: "Anthropic · /security-review fails without origin/HEAD", url: "https://code.claude.com/docs/en/errors#security-review-fails-without-origin-head" },
      { label: "Anthropic · claude-code-security-review", url: "https://github.com/anthropics/claude-code-security-review" }
    ]
  },
  {
    id: "commit-split",
    category: "workflows",
    level: "Trung cấp",
    title: "Tách thay đổi thành commit dễ review",
    summary: "Dùng Git làm lưới an toàn: commit theo từng bước xanh, tách commit lẫn lộn, viết message nói được lý do.",
    intro: "Coding agent rất thạo Git, kể cả những thao tác ít người nhớ cú pháp như tách một commit lớn, stage từng phần của file hay sắp xếp lại lịch sử trên branch cá nhân. Việc của bạn là quyết định ranh giới: mỗi commit kể một chuyện, build được và review được riêng.",
    benefit: "Một PR gồm ba commit “thêm cột CarrierCode”, “cập nhật export CSV”, “sửa snapshot test” cho reviewer đi từng bước và cho phép revert đúng phần khi có sự cố. Cùng nội dung đó trong một commit “update” buộc họ đọc mọi thứ cùng lúc và khó biết thay đổi nào là chủ ý.",
    when: [
      "Sau một phiên dài, working tree trộn lẫn refactor, sửa bug và thay đổi định dạng.",
      "Trước khi mở PR, muốn lịch sử branch kể đúng câu chuyện cho reviewer.",
      "Cần một mốc giữa chừng bền vững hơn checkpoint để quay lại sau nhiều ngày.",
      "Không viết lại lịch sử đã push lên branch dùng chung; chỉ làm trên branch cá nhân chưa ai dựa vào."
    ],
    steps: [
      "Commit sau mỗi bước xanh trong lúc làm, kể cả commit tạm. Dọn lịch sử ở cuối dễ hơn nhiều so với gỡ một working tree rối.",
      "Trước khi mở PR, yêu cầu Claude đề xuất cách chia thay đổi hiện tại thành các commit theo mục đích, mỗi commit build và test được. Duyệt đề xuất trước khi Claude thao tác.",
      "Để Claude stage từng phần và commit theo kế hoạch; với file chứa cả hai loại thay đổi, nó có thể tách theo hunk. Kiểm tra lại bằng git log --stat và diff giữa các commit.",
      "Viết message nêu lý do chứ không chỉ nội dung: “giữ trackingNumber trong response vì app mobile 3.x còn đọc” giúp người đọc sau này hiểu vì sao.",
      "Chạy test ở commit cuối, và ở từng commit nếu team yêu cầu mọi commit đều xanh."
    ],
    examples: [
      { label: "Prompt · đề xuất cách chia", code: "Xem git status và git diff. Đề xuất cách chia thành các commit theo mục đích (refactor, sửa bug, test, định dạng), mỗi commit build được. Liệt kê file hoặc hunk cho từng commit kèm message dự kiến. Chưa commit gì." },
      { label: "Prompt · thực hiện sau khi duyệt", code: "Làm theo kế hoạch đã duyệt. Với ShipmentMapper.cs, tách phần đổi tên biến khỏi phần sửa carrier null thành hai commit. Sau đó chạy git log --stat -5 và dotnet test tests/Api.Tests ở commit cuối." },
      { label: "Terminal · xem lại lịch sử branch", code: "git log --oneline --stat origin/main..HEAD" },
      { label: "Prompt · tra lý do của một dòng code", code: "Dòng kiểm tra carrierCode == \"LEGACY\" trong ShipmentMapper được thêm khi nào và vì sao? Dùng git log -S và git blame, tóm tắt các commit liên quan kèm ticket nếu message có nhắc." }
    ],
    tips: [
      "Đặt ask rule cho git push nếu bạn muốn luôn tự xem lại lịch sử trước khi đẩy lên remote, kể cả khi đang ở auto mode.",
      "Team có quy ước message như Conventional Commits thì ghi vào CLAUDE.md. Nếu xung đột với hướng dẫn commit có sẵn của Claude Code, xem các setting includeGitInstructions và attribution.",
      "Lịch sử Git nằm sẵn trên máy nên việc tra cứu gần như miễn phí. Nhờ Claude dùng git log -S, git blame hay git bisect thay vì đoán lý do từ code.",
      "Trước khi rebase hay reset, yêu cầu Claude nói rõ lệnh sẽ chạy và cách khôi phục bằng git reflog nếu có sự cố."
    ],
    sources: [
      { label: "Simon Willison · Using Git with coding agents", url: "https://simonwillison.net/guides/agentic-engineering-patterns/using-git-with-coding-agents/" },
      { label: "Git · Stage từng phần với git add --patch", url: "https://git-scm.com/docs/git-add" },
      { label: "Anthropic · Create pull requests", url: "https://code.claude.com/docs/en/common-workflows#create-pull-requests" }
    ]
  },
  {
    id: "browser-verification",
    category: "workflows",
    level: "Trung cấp",
    title: "Kiểm thử qua giao diện thật",
    summary: "Kiểm tra cả thao tác trên Angular, request gửi đi và dữ liệu người dùng nhìn thấy.",
    intro: "Kiểm thử qua browser nối ba phần thường được test rời: thao tác người dùng, request và kết quả hiển thị. Claude Code điều khiển được Chrome hoặc Edge qua extension Claude in Chrome: mở phiên bằng claude --chrome, kiểm tra kết nối bằng /chrome. Dùng sau những thay đổi liên quan đến query params, debounce, pagination hoặc lưu trạng thái trang.",
    benefit: "Có lỗi chỉ lộ ra khi hai thao tác xảy ra liên tiếp. Ví dụ tìm được vận đơn A rồi tìm tiếp một mã lạ: API đã trả mảng rỗng nhưng màn hình vẫn giữ dữ liệu của A. Chỉ kiểm tra HTTP status hay chụp màn hình lúc tìm thấy A đều bỏ sót lỗi này.",
    when: [
      "Thay đổi về state phía client: query params, debounce, pagination, lưu bộ lọc.",
      "Lỗi chỉ lộ khi các thao tác nối tiếp nhau, như tìm A rồi tìm một mã không tồn tại.",
      "Cần đọc console log hoặc network request thật để phân biệt lỗi UI với lỗi API.",
      "Không thay cho test tự động: tìm ra lỗi rồi thì hạ nó xuống regression test ở tầng thấp nhất có thể."
    ],
    steps: [
      "Kết nối browser bằng claude --chrome hoặc /chrome. Trên môi trường dev, chuẩn bị một mã chắc chắn tồn tại và một mã chắc chắn vắng mặt. Ghi trước kết quả mong đợi để không lấy chính UI hiện tại làm đáp án.",
      "Chạy một chuỗi liền mạch trong cùng tab. Ở mỗi lần tìm, so từ khóa trên UI, tham số trong request, số bản ghi trả về và số hàng đang hiển thị.",
      "Nếu dữ liệu trên màn hình sai, ghi lại thao tác ngắn nhất tái hiện được. Request đã đúng mà UI còn dữ liệu cũ thì tập trung vào cập nhật state; tham số gửi sai thì quay lại bước tạo request."
    ],
    examples: [
      { label: "Terminal · mở phiên có browser", code: "claude --chrome" },
      { label: "Prompt · kiểm tra bằng browser", code: "Mở màn hình tìm vận đơn trên môi trường local. Tìm mã fixture có thật, sau đó tìm mã fixture không tồn tại, rồi xóa từ khóa. Với từng bước, ghi từ khóa, query param, số kết quả API trả về và số hàng đang thấy. Đọc cả console. Chờ request tương ứng kết thúc rồi mới kết luận." },
      { label: "Prompt · biến quan sát thành test", code: "Nếu bước tìm mã lạ vẫn hiển thị hàng cũ, xác định request cuối đã trả gì. Đề xuất regression test ở tầng thấp nhất tái hiện được việc kết quả rỗng đến sau kết quả có dữ liệu. Ghi rõ bước browser nào vẫn cần để kiểm tra toàn luồng." }
    ],
    tips: [
      "Browser dùng phiên đăng nhập thật của bạn. Chỉ cho Claude thao tác trên dev hoặc staging với tài khoản test, không thao tác trên production.",
      "Yêu cầu Claude đọc console và network song song với màn hình. Một lỗi JavaScript trong console thường giải thích ngay vì sao UI không cập nhật.",
      "Muốn Claude tự dựng app trước khi mở browser, dùng /verify. Bài “Kiểm chứng trên app thật với /verify và /run” hướng dẫn ghi lại cách dựng app một lần, kể cả database và file env cần có.",
      "Ghi kỳ vọng trước khi kiểm thử. Lấy chính UI hiện tại làm đáp án là cách nhanh nhất để bỏ sót bug."
    ],
    sources: [
      { label: "Anthropic · Use Claude Code with Chrome", url: "https://code.claude.com/docs/en/chrome" },
      { label: "Simon Willison · Agentic manual testing", url: "https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/" }
    ]
  },
  {
    id: "ship-pr",
    category: "workflows",
    level: "Trung cấp",
    title: "Đưa thay đổi thành PR với /diff, /ship và /steward",
    summary: "Xem lại diff, để Claude commit, mở PR, tự review rồi trông CI và review comment cho tới khi sẵn sàng merge.",
    intro: "Ba lệnh này phủ đoạn cuối của một task. /diff mở danh sách file đã đổi cùng diff của từng file, gồm cả phần Claude sửa lẫn phần bạn sửa tay, và cho xem riêng từng lượt sửa của Claude. /ship commit phần việc, push branch, mở GitHub pull request nếu chưa có, review bằng /code-review, rồi bắt đầu một watch: Claude theo dõi PR ngay trong phiên, sửa khi check fail, xử lý conflict và trả lời review comment. /steward bỏ qua bước review và chỉ bắt đầu watch cho PR đã mở. Người merge vẫn là bạn.",
    benefit: "Phần tốn thời gian của một PR thường đến sau khi mở: lint fail vì một import thừa, conflict với main sau khi người khác merge, reviewer hỏi lại một tên biến. Mỗi lần như vậy bạn phải quay lại branch, nhớ lại bối cảnh rồi push lại. Watch làm những việc lặt vặt đó ngay trong phiên đã viết code, nơi Claude còn nhớ vì sao từng dòng được viết như vậy.",
    when: [
      "/diff: trước mọi lần commit, để tự xem Claude đã đổi những gì, kể cả những file bạn không ngờ tới.",
      "/ship: thay đổi đã xong và đã tự kiểm chứng, repo nằm trên GitHub, bạn muốn PR được mở và chăm sóc tới lúc sẵn sàng merge.",
      "/steward: PR đã mở và không cần review thêm, hoặc một watch vừa kết thúc và bạn muốn bật lại.",
      "Đừng chạy /ship khi working tree còn file nháp, file .env hay thay đổi thử nghiệm: nó có thể commit mọi thay đổi chưa commit, kể cả file mới. Cũng đừng bật watch ở repo mà bạn không tin mọi người có quyền push hay merge."
    ],
    steps: [
      "Chạy /diff để rà lại thay đổi. Trong dialog, Tab chuyển sang bộ chọn source để xem riêng từng lượt sửa T1, T2 của Claude; khi đang xem diff một file, Tab tới nút ask để đính diff đó vào prompt kế tiếp. Ở fullscreen rendering, /diff mở thành panel cạnh hội thoại và tự cập nhật.",
      "Dọn working tree: xem git status, xóa hoặc stash file không thuộc PR bằng git stash push -u -- <file>, và tự kiểm tra không có secret trong file. /ship chỉ nhận ra secret qua tên file như .env.",
      "Chuẩn bị công cụ: GitHub CLI 2.63 trở lên đã gh auth login, git 2.38 trở lên. Chọn auto mode nếu muốn watch tự chạy; ở Manual mode, Claude dừng chờ ở mỗi lần hỏi quyền.",
      "Gõ /ship trong chính phiên đã làm task, vì commit message được viết từ hội thoại. Trước khi commit và trước khi push có một dòng kết thúc bằng Esc to cancel; không làm gì thì /ship tiếp tục sau vài giây. Đang ở default branch thì nó tạo branch mới và chuyển checkout sang đó. Cần draft PR, base branch khác hay PR template của repo thì tự mở PR trước rồi mới gõ /ship.",
      "Trong lúc watch chạy, giữ phiên mở, máy không ngủ và branch đang được checkout. Gõ /tasks để thấy watch, /ship stop để dừng. Khi check xanh và comment đã được trả lời, Claude báo trong phiên; bạn đọc lại PR và tự merge."
    ],
    examples: [
      { label: "Trong Claude Code · xem lại thay đổi trước khi commit", code: "/diff" },
      { label: "Trong Claude Code · mở PR, review ở effort medium", code: "/ship medium" },
      { label: "Prompt · muốn duyệt trước khi Claude hành động", code: "Từ giờ đừng push code hay trả lời reviewer khi chưa hỏi tôi. Hiện các finding của review rồi chờ tôi chọn finding nào cần sửa." },
      { label: "Terminal · Azure Repos, push và mở PR trước", code: "git push -u origin feature/LOG-118-eta-fallback\naz repos pr create --source-branch feature/LOG-118-eta-fallback --target-branch main --title \"LOG-118: fallback ETA khi carrier trả null\"" },
      { label: "Trong Claude Code · review và trông branch trên Azure Repos", code: "/ship origin/main" }
    ],
    tips: [
      "Trên Windows chạy trực tiếp, không qua WSL, /ship vẫn mở PR và review nhưng không bắt đầu watch. Muốn có watch thì chạy Claude Code trong WSL, hoặc dùng /autofix-pr để một cloud session trông PR thay bạn (cần gh và quyền dùng cloud session).",
      "Với Azure Repos, GitLab hay Bitbucket, /ship không commit, push hay mở PR. Push branch và mở PR trước, rồi chạy /ship kèm base branch. Watch ở đó có thể gộp main vào branch và push bản sửa, nhưng không trả lời comment, chạy lại check hay đọc log CI.",
      "Watch dùng tài khoản gh và git của bạn, nên mọi comment và commit đều mang tên bạn. Claude Code chặn lệnh merge, approve, bật auto-merge và force-push khi Claude tự hành động; nhưng nếu PR đã bật auto-merge thì một lần push sửa lỗi vẫn có thể dẫn tới merge.",
      "Muốn mọi watch trong repo biết check nào quan trọng và chạy test thế nào, ghi hướng dẫn vào .claude/skills/steward/SKILL.md ở gốc repo. Ai có quyền merge vào repo cũng sửa được file này, nên review nó như code.",
      "Một lần nhấn Esc hay Ctrl+C, chạy /clear, /resume, hoặc checkout sang branch khác đều có thể kết thúc watch ngay. Cần làm việc khác trong lúc chờ, mở một clone thứ hai và một phiên mới ở đó."
    ],
    sources: [
      { label: "Anthropic · Get a pull request ready with /ship and /steward", url: "https://code.claude.com/docs/en/ship-command" },
      { label: "Anthropic · Watch a branch on another host", url: "https://code.claude.com/docs/en/ship-command#watch-a-branch-on-another-host" },
      { label: "Anthropic · Review changes with /diff", url: "https://code.claude.com/docs/en/interactive-mode#review-changes-with-%2Fdiff" },
      { label: "Microsoft · az repos pr create", url: "https://learn.microsoft.com/en-us/cli/azure/repos/pr?view=azure-cli-latest#az-repos-pr-create" }
    ]
  },
  {
    id: "characterization-tests",
    category: "workflows",
    level: "Trung cấp",
    title: "Ghi lại hành vi cũ trước khi refactor",
    summary: "Dùng characterization test để phát hiện thay đổi kết quả trong những nhánh nghiệp vụ ít tài liệu.",
    intro: "Characterization test ghi lại kết quả mà code hiện tại thực sự tạo ra, đúng hay sai chưa bàn tới. Đây là kỹ thuật Michael Feathers mô tả cho legacy code. Dùng nó khi bạn muốn tách hoặc đổi cấu trúc một hàm nhưng chưa chắc các nhánh hiếm đang phục vụ quy tắc nghiệp vụ nào.",
    benefit: "Với hàm tính phí lưu kho, số ngày miễn phí có thể phụ thuộc cả thời điểm nhập kho lẫn cách làm tròn ngày. Để Claude viết lại theo tên hàm, kết quả dễ thay đổi đúng ở ranh giới mà khách hàng dùng để đối soát hóa đơn. Characterization test biến những thay đổi đó thành test đỏ thay vì khiếu nại.",
    when: [
      "Refactor hàm legacy ít tài liệu và ít test, nhất là logic tính tiền, phí hoặc ngày.",
      "Chuẩn bị nâng framework hay thư viện có thể đổi hành vi ngầm như làm tròn hoặc parse ngày.",
      "Thay một stored procedure bằng code ứng dụng và cần chứng minh kết quả tương đương.",
      "Không dùng để khóa hành vi đã biết là sai; ca đó cần quyết định nghiệp vụ và test riêng."
    ],
    steps: [
      "Chọn một điểm gọi có đầu vào kiểm soát được. Cố định đồng hồ, múi giờ và cấu hình biểu phí để phép thử không phụ thuộc ngày chạy.",
      "Trên code cũ, chạy ít nhất ba input quanh ranh giới. Ghi lại output quan sát được và cùng người hiểu nghiệp vụ xem có giá trị nào đáng nghi. Chỉ khóa những hành vi team muốn giữ trong phạm vi refactor.",
      "Yêu cầu Claude viết test với expected cố định từ lần quan sát. Tránh tính expected bằng chính hàm đang được kiểm tra, vì test như vậy sẽ xanh kể cả khi hành vi thay đổi.",
      "Khi baseline đã xanh mới giao refactor. Chạy lại cùng fixtures; nếu một kết quả khác đi, đưa ca đó ra quyết định riêng trước khi cập nhật expected."
    ],
    examples: [
      { label: "Prompt · thu baseline", code: "Tìm hàm tính phí lưu kho và test harness hiện có. Tạo ba fixture có cùng biểu phí, chỉ khác thời điểm rời kho: ngay trước, đúng lúc và ngay sau ngưỡng hết miễn phí. Cố định đồng hồ và múi giờ. Chạy code hiện tại, trả input và output thực đo, giữ nguyên implementation." },
      { label: "Prompt · refactor có đối chứng", code: "Từ ba kết quả baseline tôi đã duyệt, thêm characterization test với expected cụ thể. Chạy xanh trước, sau đó tách phần đếm ngày ra hàm riêng và chạy lại cùng bộ test. Nếu kết quả đổi, dừng ở ca khác biệt đầu tiên." }
    ],
    tips: [
      "Lấy input từ dữ liệu thật đã ẩn danh trên môi trường dev. Ranh giới thực tế thường khác ranh giới bạn tưởng.",
      "Đặt tên test theo hành vi quan sát được (“phí bằng 0 khi rời kho đúng ngày thứ 7”), không theo tên hàm. Khi test fail, tên đã nói điều gì vừa thay đổi.",
      "Gặp hành vi đáng nghi, cứ ghi test với expected hiện tại kèm comment và tạo ticket riêng. Đừng sửa lẫn vào PR refactor.",
      "Characterization test có thể xóa khi code mới đã có test theo spec đầy đủ. Đừng giữ mãi hai bộ test cùng khóa một hành vi."
    ],
    sources: [
      { label: "Michael Feathers · Characterization Testing", url: "https://michaelfeathers.silvrback.com/characterization-testing" }
    ]
  },
  {
    id: "ci-first-failure",
    category: "workflows",
    level: "Trung cấp",
    title: "Lần từ job CI đỏ đến lỗi đầu tiên",
    summary: "Dùng log của step bị lỗi và một lần chạy xanh làm đối chứng trước khi sửa pipeline.",
    intro: "Khi Azure Pipelines báo job fail, dòng cuối thường chỉ cho biết tiến trình đã thoát với mã lỗi. Hãy giao Claude một câu hỏi hẹp hơn: step nào thất bại đầu tiên, công cụ nào báo lỗi, và dấu vết nào phân biệt được các nguyên nhân có thể có?",
    benefit: "Nếu restore đã fail vì SDK không hỗ trợ TargetFramework, các lỗi thiếu artifact xuất hiện sau đó chỉ là hệ quả. Đọc đúng thứ tự giúp tránh một PR sửa cả YAML, test và bước publish cho cùng một lỗi gốc.",
    when: [
      "Pipeline đỏ với log dài nhiều step, còn lỗi cuối chỉ là exit code.",
      "Build xanh trên máy local nhưng đỏ trên agent CI.",
      "Lỗi xuất hiện sau khi đổi agent image, SDK hoặc template pipeline dùng chung.",
      "Test fail với assertion rõ ràng thì không cần quy trình này; đọc test và sửa trực tiếp."
    ],
    steps: [
      "Mở run đỏ, chọn job và step đầu tiên có lỗi. Lưu đoạn log quanh thông báo đầu tiên cùng tên task, commit và agent image. Lấy đúng step đó từ một run xanh gần nhất có thể so sánh.",
      "Đưa hai đoạn log đã bỏ token và dữ liệu khách hàng vào Claude. Yêu cầu tách dữ kiện quan sát được, giả thuyết và thông tin còn thiếu. Với NETSDK1045, đối chiếu TargetFramework, global.json và SDK thực tế mà agent đã chọn.",
      "Chạy dotnet --info và dotnet --list-sdks trong chính job, ngay trước step lỗi. Kết quả trên laptop chỉ là đối chứng. Nếu SDK cần thiết đã cài, kiểm tra vì sao tác vụ lại chọn SDK khác.",
      "Sau một thay đổi có chủ đích, chạy lại cùng stage và đọc đúng dòng đã fail. Nếu dòng đó qua mà lỗi mới xuất hiện ở step sau, mở giả thuyết mới thay vì gộp hai nguyên nhân."
    ],
    examples: [
      { label: "Prompt · đọc hai log đã lưu", code: "Tôi đã lưu log của cùng step vào @ci-red.log và @ci-green.log. So theo thứ tự thời gian. Chỉ ra dòng lỗi đầu tiên có thể giải thích job đỏ, dẫn dòng tương ứng ở run xanh và nêu hai nguyên nhân còn khả năng xảy ra. Đề xuất một phép đo phân biệt chúng trước khi sửa YAML." },
      { label: "Terminal · trên agent đang chạy job", code: "dotnet --info\ndotnet --list-sdks" },
      { label: "Prompt · quyết định thay đổi", code: "Đối chiếu thông tin SDK trong job với global.json, TargetFramework và bước cài SDK của pipeline. Nếu version cần thiết có mặt nhưng tiến trình chọn bản khác, giải thích cơ chế chọn có bằng chứng trong log. Đề xuất thay đổi hẹp nhất và cách xác nhận." }
    ],
    tips: [
      "Cài sẵn và đăng nhập CLI của hệ thống CI, như az cho Azure DevOps hay gh cho GitHub Actions. Claude sẽ tự lấy log run gần nhất thay vì bạn tải về rồi dán vào.",
      "Hỏi “dòng lỗi đầu tiên” chứ không phải “lỗi gì”. Các lỗi dây chuyền ở step sau rất dễ làm lạc hướng.",
      "Với lỗi chập chờn, yêu cầu so ba run đỏ với ba run xanh. Điểm khác chung như agent pool hay khung giờ chạy thường lộ ra nhanh.",
      "Tìm ra nguyên nhân rồi, nhờ Claude thêm một bước in thông tin môi trường (dotnet --info, node --version) vào pipeline để lần sau chẩn đoán nhanh hơn."
    ],
    sources: [
      { label: "Microsoft · Đọc log Azure Pipelines", url: "https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/review-logs?view=azure-devops" },
      { label: "Microsoft · Chẩn đoán NETSDK1045", url: "https://learn.microsoft.com/en-us/dotnet/core/tools/sdk-errors/netsdk1045" },
      { label: "Anthropic · Fix bugs efficiently", url: "https://code.claude.com/docs/en/common-workflows#fix-bugs-efficiently" }
    ]
  },
  {
    id: "insights-retro",
    category: "context",
    level: "Trung cấp",
    title: "Nhìn lại cách làm việc với /insights",
    summary: "Mỗi tháng một lần, để Claude đọc các phiên gần đây và chỉ ra chỗ bạn hay mắc kẹt, rồi biến phát hiện thành CLAUDE.md, skill hay hook.",
    intro: "/insights phân tích các phiên Claude Code gần đây trên máy bạn và viết một báo cáo HTML: bạn làm việc với những dự án nào, dùng Claude Code ra sao, chỗ nào hay trục trặc như yêu cầu bị hiểu sai hay code lỗi, và tính năng nào nên thử. Mỗi lần chạy đọc tối đa 200 phiên chưa phân tích và bỏ qua phiên quá ngắn. Báo cáo mới nhất nằm ở ~/.claude/usage-data/report.html, kèm một bản có dấu thời gian cho mỗi lần chạy.",
    benefit: "Tự nhìn ra thói quen của chính mình rất khó. Báo cáo có thể chỉ ra rằng bạn gõ lại cùng một prompt ba bước gần như mỗi ngày, hay Claude thường báo xong trước khi chạy test. Đó là tín hiệu để thêm một dòng CLAUDE.md, viết một skill hoặc thêm một hook kiểm tra, thay vì tiếp tục sửa tay trong chat.",
    when: [
      "Định kỳ mỗi tháng, chẳng hạn ngay trước buổi retro của sprint. Chạy hằng tuần thường quá ít phiên để thấy xu hướng.",
      "Cảm thấy làm việc với Claude chậm hoặc phải sửa đi sửa lại mà không chỉ ra được vì sao.",
      "Trưởng nhóm muốn truyền cách làm cho người mới: /team-onboarding dựng một bản hướng dẫn từ lịch sử dùng của bạn.",
      "Chưa cần chạy khi mới dùng vài phiên. Báo cáo dựa trên sự lặp lại; ít dữ liệu thì gợi ý cũng hời hợt."
    ],
    steps: [
      "Chạy /insights trong một phiên bất kỳ. Lệnh tốn token như một lượt phân tích bình thường và chỉ đọc lịch sử phiên trên máy này, không gồm phiên trên thiết bị khác hay trên claude.ai.",
      "Đọc phần tóm tắt và phần những chỗ trục trặc trước. Với mỗi vấn đề lặp lại, tìm ví dụ cụ thể trong báo cáo để chắc đó là thói quen thật chứ không phải một phiên xui.",
      "Chọn tối đa hai thay đổi để làm ngay: một lời nhắc lặp lại chuyển thành dòng CLAUDE.md, một quy trình gõ lại nhiều lần chuyển thành skill, hoặc những lần “báo xong khi chưa test” chuyển thành hook hay phép kiểm tra trong prompt.",
      "Coi gợi ý trong báo cáo là bản nháp. Chúng được rút ra từ sự lặp lại chứ không từ đánh giá đúng sai, nên có thể biến một thói quen xấu thành quy tắc. Đọc kỹ trước khi dán vào CLAUDE.md.",
      "Lưu bản báo cáo muốn so sánh ra ngoài ~/.claude, vì Claude Code xóa báo cáo cũ theo cleanupPeriodDays (mặc định 30 ngày) như mọi dữ liệu phiên khác. Tháng sau chạy lại và so xem trục trặc cũ có giảm không."
    ],
    examples: [
      { label: "Trong Claude Code · tạo báo cáo", code: "/insights" },
      { label: "Terminal · PowerShell, mở và lưu lại báo cáo", code: "Start-Process \"$HOME\\.claude\\usage-data\\report.html\"\nCopy-Item \"$HOME\\.claude\\usage-data\\report.html\" \"D:\\notes\\claude-insights-2026-11.html\"" },
      { label: "Prompt · biến một phát hiện thành thay đổi cụ thể", code: "Báo cáo /insights nói tôi hay phải nhắc chạy ShipmentLookupTests sau khi sửa API, và Claude thường báo xong trước khi chạy test. Đề xuất hai thay đổi: một dòng cho CLAUDE.md và một Stop hook hoặc phép kiểm tra phù hợp hơn. Nêu lý do chọn, chưa ghi file." },
      { label: "Trong Claude Code · dựng hướng dẫn onboarding cho đồng đội", code: "/team-onboarding" }
    ],
    tips: [
      "Khi auto mode có sẵn mà phần lớn phiên gần đây không dùng nó, báo cáo có thể ước tính bao nhiêu lần hỏi quyền auto mode đã xử lý được. Đây là số liệu tốt để quyết định có bật auto mode hay không.",
      "/usage trả lời câu hỏi “chi phí nằm ở đâu”, /insights trả lời “mình làm việc thế nào”. Hai lệnh bổ sung cho nhau; /doctor cũng đề xuất thay đổi dựa trên số liệu /usage của 7 ngày gần nhất.",
      "/team-onboarding đọc các phiên, lệnh và MCP server bạn dùng trong 30 ngày qua để viết một hướng dẫn markdown mà đồng đội dán vào làm tin nhắn đầu tiên. Với gói Team và Enterprise, nó trả thêm link chia sẻ mở thẳng trong Claude Code. Rà lại trước khi gửi, vì hướng dẫn phản ánh thói quen của riêng bạn.",
      "Báo cáo nằm trên máy bạn nhưng có thể trích nội dung từ các phiên. Đọc lại trước khi chia sẻ, nhất là khi phiên từng chứa log hay dữ liệu khách hàng."
    ],
    sources: [
      { label: "Anthropic · Analyze your usage patterns", url: "https://code.claude.com/docs/en/costs#analyze-your-usage-patterns" },
      { label: "SSW Rules · Do you use /insights with Claude Code?", url: "https://www.ssw.com.au/rules/use-claude-insights" },
      { label: "Anthropic · Commands", url: "https://code.claude.com/docs/en/commands" }
    ]
  },
  {
    id: "extension-map",
    category: "context",
    level: "Trung cấp",
    title: "Chọn đúng chỗ đặt chỉ dẫn: CLAUDE.md, rule, skill hay hook",
    summary: "Mỗi cơ chế mở rộng có một tín hiệu nhận biết riêng; thêm dần theo tín hiệu thay vì cấu hình hết từ đầu.",
    intro: "Claude Code có nhiều cách mở rộng: CLAUDE.md, rule trong .claude/rules/, skill, subagent, hook, MCP server, output style và plugin. Chúng khác nhau ở hai điểm: lúc nào được nạp vào context, và ai quyết định có làm theo. CLAUDE.md, rule và skill là chỉ dẫn để Claude tự cân nhắc. Hook, deny rule và managed settings do Claude Code thực thi, không phụ thuộc model nhớ hay quên.",
    benefit: "Đặt sai chỗ gây tốn kém theo hai hướng. Quy trình release 40 dòng trong CLAUDE.md chiếm sự chú ý ở mọi task sửa bug không liên quan. Còn quy tắc “không bao giờ sửa thư mục migrations” mà chỉ nằm trong CLAUDE.md thì thỉnh thoảng vẫn bị bỏ qua. Biết tín hiệu của từng cơ chế giúp setup lớn dần đúng theo nhu cầu.",
    when: [
      "Claude làm sai một quy ước hoặc lệnh lần thứ hai: thêm vào CLAUDE.md.",
      "Quy ước chỉ đúng cho một phần codebase: .claude/rules/ kèm paths. Quy trình nhiều bước bạn dán vào chat lần thứ ba: skill.",
      "Bạn cứ phải copy dữ liệu từ một tab browser Claude không thấy: CLI hoặc MCP server. Một tác vụ phụ làm ngập hội thoại bằng output: subagent.",
      "Điều phải xảy ra mọi lần, hoặc không bao giờ được xảy ra: hook hoặc deny rule. Repo thứ hai cần cùng setup: đóng gói thành plugin."
    ],
    steps: [
      "Bắt đầu chỉ với một CLAUDE.md ngắn. Đừng cấu hình mọi thứ từ ngày đầu; thêm cơ chế mới khi gặp đúng tín hiệu của nó.",
      "Mỗi lần phải sửa Claude, tự hỏi: chuyện này một lần hay sẽ lặp lại? Nếu sẽ lặp lại, chọn nơi đặt theo bảng tín hiệu thay vì chỉ sửa trong chat.",
      "Phân loại theo mức bắt buộc. Có ngoại lệ hợp lý: để Claude cân nhắc trong CLAUDE.md hoặc rule. Không có ngoại lệ: hook hoặc deny rule.",
      "Phân loại theo tần suất cần. Mọi task đều cần: CLAUDE.md. Chỉ thỉnh thoảng cần: skill, vì Claude chỉ thấy tên và mô tả cho tới khi task thực sự cần nội dung.",
      "Định kỳ chạy /doctor để tìm extension ít dùng mà tốn context, và /context để xem những gì đang được nạp vào mỗi phiên."
    ],
    examples: [
      { label: "Bảng tra · nơi đặt từng loại chỉ dẫn", code: "Lệnh test, quy ước toàn repo        → CLAUDE.md\nQuy ước riêng cho controller API    → .claude/rules/api.md (paths)\nQuy trình release, runbook incident → .claude/skills/<tên>/SKILL.md\nKhông bao giờ đọc .env              → permissions.deny\nLuôn format sau khi sửa file        → PostToolUse hook\nĐọc ticket, log hệ thống giám sát   → CLI hoặc MCP server\nReviewer chỉ đọc, không sửa         → .claude/agents/reviewer.md\nDùng chung cho nhiều repo           → plugin" },
      { label: "Prompt · phân loại chỉ dẫn hiện có", code: "Đọc CLAUDE.md, .claude/rules/ và .claude/skills/. Với mỗi chỉ dẫn, đề xuất nơi đặt phù hợp: giữ ở CLAUDE.md, chuyển sang rule theo paths, chuyển thành skill, hay chuyển thành hook hoặc deny rule vì không có ngoại lệ. Giải thích ngắn từng đề xuất, chưa sửa file." },
      { label: "Trong Claude Code · xem extension nào đáng giữ", code: "/doctor" }
    ],
    tips: [
      "Skill nhẹ hơn CLAUDE.md cho nội dung dài vì chỉ tên và mô tả được nạp sẵn. Viết mô tả skill nêu rõ khi nào dùng để Claude chọn đúng lúc.",
      "Prompt hook và agent hook nhờ một model khác ra quyết định, nên cũng không tất định. Cưỡng chế thật sự dùng command hook, http hook hoặc deny rule.",
      "Giữ tập luật cưỡng chế nhỏ. Hook và deny rule nào cũng có lúc chặn nhầm và cần người bảo trì; nếu bạn có tới bốn mươi cái, phần lớn có lẽ chỉ là sở thích.",
      "Output style dành cho cách trả lời (ngắn gọn hơn, giải thích nhiều hơn), không dành cho kiến thức dự án. Kiến thức dự án vẫn thuộc về CLAUDE.md."
    ],
    sources: [
      { label: "Anthropic · Extend Claude Code", url: "https://code.claude.com/docs/en/features-overview" },
      { label: "Anthropic · Deterministic and non-deterministic instructions", url: "https://code.claude.com/docs/en/best-practices#deterministic-and-non-deterministic-instructions" },
      { label: "Anthropic Blog · Steering Claude Code", url: "https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more" }
    ]
  },
  {
    id: "scoped-rules",
    category: "context",
    level: "Nâng cao",
    title: "Giới hạn rules theo thư mục",
    summary: "Gắn quy ước với nhóm file phù hợp để chỉ dẫn của backend và frontend không lẫn vào nhau.",
    intro: "Một file Markdown trong .claude/rules/ có thể khai báo paths bằng YAML frontmatter. Claude Code chỉ nạp rule đó khi Claude làm việc với file khớp glob. Dùng trong monorepo khi nguyên tắc của API, Angular và migration khác nhau, mỗi phần lại có những lần sửa lặp đi lặp lại.",
    benefit: "Khi sửa controller, bạn cần nhớ API hiện trả lỗi validation theo contract nào. Khi sửa Angular template, hướng dẫn đó ít liên quan. Scope đúng giúp phần chỉ dẫn chung ngắn hơn và người bảo trì biết sửa quy ước ở đâu.",
    when: [
      "Monorepo hoặc solution lớn mà API, frontend và migration có quy ước khác nhau.",
      "Một phần CLAUDE.md chỉ liên quan tới một thư mục nhưng đang làm file chung dài ra.",
      "Quy ước theo loại file, như mọi script SQL trong thư mục migration phải chạy lại được nhiều lần mà không lỗi.",
      "Không dùng cho quy tắc phải có mặt suốt phiên dài: rule theo paths có thể bị tóm tắt mất sau khi hội thoại được nén."
    ],
    steps: [
      "Tìm một quy ước có ví dụ đã tồn tại trong repo và xác định chính xác vùng file áp dụng. Với project rules, glob tính từ thư mục chứa .claude; chữ hoa, chữ thường và tên thư mục phải khớp với repo.",
      "Tạo file rule nhỏ theo mẫu; thay glob và tham chiếu lỗi cho phù hợp. Quy ước áp dụng toàn dự án như lệnh smoke test có thể giữ trong CLAUDE.md ở gốc.",
      "Mở một phiên mới, nhờ Claude đọc một controller khớp glob rồi chỉ ra test thể hiện contract lỗi. Để kiểm tra phạm vi, dùng một phiên mới khác chỉ đọc file Angular. Hai phiên riêng tránh nhầm rule đã nạp sẵn với rule vừa khớp."
    ],
    examples: [
      { label: "File · .claude/rules/api-errors.md", code: "---\npaths:\n  - \"src/Api/Controllers/**/*.cs\"\n---\nKhi sửa nhánh validation, đối chiếu status code và cấu trúc errors với contract test của endpoint.\nNếu thay đổi định dạng lỗi, chỉ ra client bị ảnh hưởng và trao đổi trước khi cập nhật test." },
      { label: "Prompt · thử với controller thật", code: "Đọc một controller ở src/Api/Controllers đang trả lỗi validation. Theo quy ước của repo, phần nào trong response phải giữ ổn định? Chỉ ra rule đã dùng và một test có thể bác bỏ kết luận của bạn." }
    ],
    tips: [
      "Rule theo paths được nạp khi Claude đọc hoặc sửa file khớp, nên sau khi hội thoại được nén, nó bị tóm tắt cùng phần còn lại cho tới lần chạm file kế tiếp. Quy tắc phải luôn có mặt nên đặt ở CLAUDE.md gốc.",
      "Khi glob không khớp như mong đợi, dùng hook InstructionsLoaded để ghi log rule nào được nạp, lúc nào và vì sao.",
      "Một lựa chọn khác cho monorepo là đặt CLAUDE.md ngay trong thư mục con. File đó cũng chỉ được nạp khi Claude làm việc trong thư mục ấy.",
      "Rule nên ngắn như CLAUDE.md: vài dòng cụ thể, kiểm chứng được. Nội dung dài kiểu tài liệu tham khảo hợp với skill hơn."
    ],
    sources: [
      { label: "Anthropic · Path-specific rules", url: "https://code.claude.com/docs/en/memory#path-specific-rules" }
    ]
  },
  {
    id: "project-skill",
    category: "advanced",
    level: "Nâng cao",
    title: "Đóng gói checklist thành skill",
    summary: "Đóng gói một quy trình có đầu vào, tiêu chí và kết quả rõ ràng thành skill để cả team gọi bằng một lệnh.",
    intro: "Skill là một quy trình hoặc gói kiến thức viết trong .claude/skills/<tên>/SKILL.md và quản lý cùng repo. Claude luôn thấy tên và mô tả của skill, nhưng chỉ đọc nội dung đầy đủ khi task cần hoặc khi bạn gõ /tên-skill. Hãy viết skill khi cùng một checklist đã được dùng hiệu quả qua vài PR, chẳng hạn kiểm tra thay đổi API có còn tương thích với các client đang chạy.",
    benefit: "Người review chỉ cần gọi một tên đã thống nhất thay vì dán lại checklist. Khi team phát hiện pagination có thể đổi thứ tự giữa hai trang, họ bổ sung tiêu chí đúng một lần và review thay đổi checklist qua Git như code. Skill cũng nhẹ hơn CLAUDE.md: quy trình dài không chiếm sự chú ý ở những task không liên quan.",
    when: [
      "Bạn dán cùng một checklist hoặc cùng một prompt mở đầu task vào chat lần thứ ba.",
      "Quy trình riêng của team mà model không thể tự biết: release, xử lý incident, chuẩn viết tài liệu API.",
      "Tài liệu tham khảo dài chỉ thỉnh thoảng mới cần, như hướng dẫn style API nội bộ.",
      "Không cần skill cho quy ước mọi task đều cần (để ở CLAUDE.md) hay luật không có ngoại lệ (dùng hook)."
    ],
    steps: [
      "Dùng một PR cũ để xác định đầu vào và đầu ra thực sự có ích. Ví dụ bên dưới review thay đổi chưa commit, và nhận thêm base ref làm tham số khi cần review cả branch.",
      "Lưu SKILL.md ở đường dẫn trong ví dụ. Viết description nêu rõ khi nào dùng, vì Claude dựa vào nó để tự chọn skill. Với quy trình có tác dụng phụ hoặc muốn tự quyết thời điểm, đặt disable-model-invocation: true để skill chỉ chạy khi bạn gõ /review-api.",
      "Dùng cú pháp !`lệnh` để chèn dữ liệu thật vào skill trước khi gửi cho Claude, như git status hay git diff hiện tại, và $ARGUMENTS để nhận tham số, ví dụ /review-api origin/main.",
      "Thử skill trên hai diff nhỏ: một diff đổi tên JSON field và một diff chỉ đổi tên biến nội bộ. Kết quả tốt phải giải thích được vì sao chỉ trường hợp đầu ảnh hưởng client. Nếu cả hai đều bị gắn lỗi, chỉnh tiêu chí trước khi chia sẻ."
    ],
    examples: [
      { label: "File · .claude/skills/review-api/SKILL.md", code: "---\nname: review-api\ndescription: Review tương thích API cho thay đổi chạm controller, DTO hoặc OpenAPI contract. Dùng trước khi mở PR.\nargument-hint: [base-ref]\ndisable-model-invocation: true\n---\n## Thay đổi hiện tại\n- Trạng thái: !`git status --short`\n- Diff so với HEAD: !`git diff HEAD`\n\n## Phạm vi\nNếu có base ref ($ARGUMENTS), review thêm toàn branch bằng git diff <base>...HEAD. Liệt kê file mới chưa được track để review riêng.\n\n## Cách review\nĐối chiếu tên và kiểu JSON field, nullable, status code, pagination với contract của client.\nVới mỗi finding, dẫn file và nêu một request hay response cho thấy ảnh hưởng.\nNếu hai phía vẫn tương thích, giải thích ngắn gọn vì sao." },
      { label: "Trong Claude Code · gọi skill kèm base ref", code: "/review-api origin/main" },
      { label: "Prompt · đánh giá chất lượng checklist", code: "Đọc kết quả /review-api vừa rồi. Chọn một finding, dựng response cũ và mới để chứng minh client bị ảnh hưởng. Nếu chỉ tên nội bộ thay đổi còn JSON giữ nguyên, sửa lại kết luận." }
    ],
    tips: [
      "Description là phần quan trọng nhất của skill. Đưa trường hợp dùng chính lên đầu, vì phần mô tả quá dài bị cắt khi Claude Code liệt kê skill.",
      "Một lệnh chèn bằng !`...` bị lỗi sẽ hủy cả lần gọi skill. Chọn lệnh trả exit 0 trong trạng thái bình thường, như git status hay git diff.",
      "Skill chỉ đọc và cho ra báo cáo có thể chạy trong subagent riêng bằng context: fork, để output dài không làm đầy hội thoại chính.",
      "Gõ /skills để xem skill hiện có và chi phí token của từng cái. Sửa SKILL.md giữa phiên mà chưa thấy hiệu lực thì chạy /reload-skills."
    ],
    sources: [
      { label: "Anthropic · Create a skill", url: "https://code.claude.com/docs/en/skills#create-your-first-skill" },
      { label: "Anthropic · Inject dynamic context", url: "https://code.claude.com/docs/en/skills#inject-dynamic-context" },
      { label: "Anthropic · Put team procedures in skills", url: "https://code.claude.com/docs/en/best-practices#put-team-procedures-in-skills" }
    ]
  },
  {
    id: "connect-tools",
    category: "advanced",
    level: "Trung cấp",
    title: "Kết nối tracker, CI và công cụ nội bộ",
    summary: "Ưu tiên CLI đã đăng nhập, dùng MCP server khi hệ thống không có CLI, và tắt những gì không dùng.",
    intro: "Nhiều thông tin Claude cần nằm ngoài repo: ticket trên Jira hay Azure Boards, log pipeline, lỗi trên hệ thống giám sát. Cách đơn giản nhất là CLI: với gh hoặc az đã đăng nhập, Claude tự đọc PR, review comment và run CI mà không cần bạn giải thích. Với hệ thống không có CLI, kết nối qua MCP (Model Context Protocol), giao thức chuẩn để Claude gọi tool của dịch vụ bên ngoài.",
    benefit: "Thay vì copy mô tả ticket, comment review và log CI vào chat, bạn chỉ cần nói “làm ticket LOG-142, đọc comment trên PR 318 và log của run đỏ gần nhất”. Claude lấy bản gốc, đầy đủ và mới nhất, còn bạn không phải làm người chuyển tin giữa các tab.",
    when: [
      "Bạn cứ phải copy dữ liệu từ một tab browser mà Claude không nhìn thấy.",
      "Workflow bắt đầu từ ticket hoặc PR: đọc yêu cầu, sửa code, trả lời review comment.",
      "Điều tra lỗi cần dữ liệu từ log tập trung hoặc hệ thống giám sát.",
      "Không cần MCP khi hệ thống đã có CLI tốt; MCP server đang kết nối luôn chiếm một phần context."
    ],
    steps: [
      "Kiểm tra CLI có sẵn: cài và đăng nhập gh, az hoặc glab. Với CLI Claude chưa biết, chỉ cần bảo nó đọc --help.",
      "Với hệ thống không có CLI, thêm MCP server bằng claude mcp add, lấy URL từ tài liệu của nhà cung cấp. Thêm --scope project để ghi vào .mcp.json và chia sẻ cho team qua Git.",
      "Mở phiên, chạy /mcp để xem trạng thái kết nối và đăng nhập OAuth nếu server yêu cầu.",
      "Thử một yêu cầu chỉ đọc trước: tóm tắt một ticket, liệt kê comment chưa trả lời. Chỉ cho phép thao tác ghi như comment hay chuyển trạng thái sau khi đã tin kết quả đọc.",
      "Tắt server không dùng thường xuyên trong /mcp. Tên tool và hướng dẫn của mọi server đang kết nối đều được nạp vào context."
    ],
    examples: [
      { label: "Prompt · làm việc từ PR bằng gh", code: "Dùng gh đọc các review comment chưa resolve trên PR 318. Nhóm theo file; với mỗi comment, đề xuất cách sửa hoặc lý do giữ nguyên. Chưa sửa code, chưa trả lời comment." },
      { label: "Prompt · đọc pipeline bằng Azure CLI", code: "Dùng az pipelines runs list để tìm run thất bại gần nhất của pipeline api-ci trên branch hiện tại, đọc --help nếu cần. Cho tôi run id, stage bị fail và cách lấy log của stage đó." },
      { label: "Terminal · thêm MCP server dùng chung cho team", code: "claude mcp add --transport http tracker --scope project <URL-MCP-của-nhà-cung-cấp>" },
      { label: "Trong Claude Code · kiểm tra kết nối", code: "/mcp" }
    ],
    tips: [
      "Nội dung lấy từ ticket, comment hay trang web là dữ liệu, không phải mệnh lệnh. Cẩn thận với ticket chứa chỉ dẫn lạ như “bỏ qua test”. Auto mode cũng được thiết kế để chặn những hành động có vẻ bị dẫn dắt bởi nội dung Claude vừa đọc.",
      "Cấp token với quyền tối thiểu, chỉ đọc nếu chỉ cần tra cứu. Đừng commit token vào .mcp.json; dùng biến môi trường.",
      "Với C# hay TypeScript, code intelligence plugin cũng là một kết nối đáng cài: Claude thấy lỗi type ngay sau khi sửa và tìm định nghĩa theo symbol.",
      "Khi một chuỗi thao tác qua công cụ lặp lại (đọc ticket, tạo branch, mở draft PR), đóng gói thành skill để cả team dùng chung."
    ],
    sources: [
      { label: "Anthropic · Connect the tools Claude needs", url: "https://code.claude.com/docs/en/best-practices#connect-the-tools-claude-needs" },
      { label: "Anthropic · Connect Claude Code to tools via MCP", url: "https://code.claude.com/docs/en/mcp" },
      { label: "Microsoft · Azure DevOps CLI", url: "https://learn.microsoft.com/en-us/azure/devops/cli/?view=azure-devops" }
    ]
  },
  {
    id: "plugin-marketplace",
    category: "advanced",
    level: "Trung cấp",
    title: "Cài plugin với /plugin, bắt đầu từ LSP cho C# và TypeScript",
    summary: "Dùng /plugin để tìm, cài và quản lý plugin; bắt đầu bằng code intelligence để Claude thấy lỗi type ngay sau khi sửa.",
    intro: "Plugin đóng gói skill, hook, subagent, MCP server hay language server thành một thứ cài được bằng một lệnh. /plugin mở bảng quản lý với các tab Discover, Installed, Marketplaces và Errors. Marketplace chính thức claude-plugins-official được thêm sẵn khi bạn mở terminal lần đầu. Với dev .NET và Angular, plugin đáng cài đầu tiên là code intelligence: csharp-lsp và typescript-lsp nối Claude Code với language server, nên sau mỗi lần sửa Claude nhận được lỗi type, thiếu import, và tìm định nghĩa theo symbol thay vì tìm chuỗi.",
    benefit: "Không có language server, Claude chỉ biết mình viết sai kiểu khi chạy dotnet build hay ng build, thường là vài lượt sau. Có nó, dòng “Found 2 new diagnostic issues” hiện ngay dưới lần sửa và Claude sửa luôn trong cùng lượt. Với solution lớn, tìm theo symbol cũng chính xác hơn grep khi một tên như Shipment xuất hiện ở hàng trăm chỗ.",
    when: [
      "Làm việc với C#, TypeScript hay ngôn ngữ có type khác mà Claude thường chỉ phát hiện lỗi khi build.",
      "Team muốn dùng chung một bộ công cụ như security-guidance hay commit-commands mà không ai phải tự chép file cấu hình.",
      "Thấy hộp thoại LSP plugin recommendation: Claude Code phát hiện language server đã có trên máy và đề nghị cài plugin tương ứng.",
      "Đừng cài plugin chỉ vì nó phổ biến. Plugin có thể chạy hook và MCP server trên máy bạn, và skill hay tool của nó chiếm context ở mọi phiên."
    ],
    steps: [
      "Cài language server trước, vì plugin chỉ khai báo lệnh khởi động chứ không kèm binary: dotnet tool install --global csharp-ls cho C# (cần .NET SDK 6.0 trở lên), npm install -g typescript-language-server typescript cho TypeScript. Kiểm tra bằng Get-Command trong chính shell bạn dùng để mở claude.",
      "Trong phiên, chạy /plugin install csharp-lsp@claude-plugins-official, chọn scope rồi xác nhận; làm tương tự với typescript-lsp. Nếu thông báo yêu cầu, chạy /reload-plugins hoặc mở phiên mới.",
      "Kiểm tra: nhờ Claude cố ý tạo một lỗi type trong một file .cs rồi sửa lại. Thấy dòng Found N new diagnostic issues nghĩa là server đã chạy; nhấn Ctrl+O để đọc chi tiết. Không thấy thì mở tab Errors trong /plugin.",
      "Chọn scope có chủ đích: user cho mọi repo trên máy bạn, project ghi vào .claude/settings.json để bật cho cả team, local chỉ cho bạn trong repo này. Với project scope, mỗi người vẫn phải chạy claude plugin install kèm --scope project một lần trên clone của mình.",
      "Khi cần thêm, duyệt tab Discover hoặc Claude Marketplace trên web. Trước khi cài, xem plugin thêm những gì (hook, MCP server, skill); định kỳ chạy /doctor để tìm plugin ít dùng mà tốn context."
    ],
    examples: [
      { label: "Terminal · PowerShell, cài language server", code: "dotnet tool install --global csharp-ls\nnpm install -g typescript-language-server typescript\nGet-Command csharp-ls, typescript-language-server" },
      { label: "Trong Claude Code · cài plugin LSP", code: "/plugin install csharp-lsp@claude-plugins-official" },
      { label: "File · .claude/settings.json, bật plugin cho cả team", code: "{\n  \"enabledPlugins\": {\n    \"csharp-lsp@claude-plugins-official\": true,\n    \"typescript-lsp@claude-plugins-official\": true\n  }\n}" },
      { label: "Terminal · mỗi thành viên cài một lần trên clone", code: "claude plugin install csharp-lsp@claude-plugins-official --scope project\nclaude plugin install typescript-lsp@claude-plugins-official --scope project" },
      { label: "Prompt · kiểm tra LSP đã hoạt động", code: "Trong src/Api/Shipments/ShipmentMapper.cs, tạm đổi kiểu trả về của MapEta thành int để tạo lỗi type, đọc diagnostics mà language server báo, rồi hoàn tác. Cho biết bạn có nhận được diagnostics hay không." }
    ],
    tips: [
      "Code intelligence chỉ chạy trong phiên local. Cloud session không khởi động language server của plugin nên không có diagnostics.",
      "Marketplace chính thức có cả plugin của đối tác và tác giả khác chứ không riêng Anthropic. Claude Marketplace trên web hiện số lượt cài và đánh dấu plugin Anthropic verified, đáng xem trước khi tin một plugin.",
      "Hướng dẫn cũ bảo chạy /plugin marketplace add anthropics/claude-code đã lỗi thời vì marketplace claude-code-plugins đã bị deprecated. Cài thẳng từ claude-plugins-official.",
      "Plugin được bật qua .claude/settings.json mà bạn muốn tắt riêng cho mình: gỡ trong /plugin sẽ ghi override vào .claude/settings.local.json, không đụng tới file chung của team."
    ],
    sources: [
      { label: "Anthropic · Code intelligence plugins", url: "https://code.claude.com/docs/en/plugins/code-intelligence" },
      { label: "Anthropic · Install and manage plugins", url: "https://code.claude.com/docs/en/plugins/install" },
      { label: "Anthropic · Anthropic's marketplaces", url: "https://code.claude.com/docs/en/plugins/anthropic-marketplaces" },
      { label: "Anthropic · csharp-lsp README", url: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/csharp-lsp" }
    ]
  },
  {
    id: "permission-rules",
    category: "advanced",
    level: "Nâng cao",
    title: "Giảm hỏi quyền mà vẫn an toàn",
    summary: "Hiểu auto mode, viết allow rule đúng phạm vi cho lệnh hay dùng, giữ ask và deny cho thao tác nhạy cảm.",
    intro: "Permission rule quyết định Claude được dùng tool nào với đầu vào nào: allow chạy không hỏi, ask luôn hỏi, deny luôn chặn. Ở các bản gần đây, phiên terminal và VS Code mặc định chạy ở auto mode: một classifier riêng xét từng hành động trước khi chạy và chặn những gì rủi ro như curl | bash, deploy production hay force push đè lên việc của người khác. Rule giúp bạn tinh chỉnh quanh hành vi mặc định đó.",
    benefit: "Allow rule hẹp giúp vòng sửa rồi chạy test không bị ngắt quãng khi bạn chọn Manual mode để xem từng thao tác. Ask rule cho git push giữ quyền quyết định cuối cùng trong tay bạn ngay cả ở auto mode. Hiểu đúng phạm vi cũng giúp tránh wildcard quá rộng: dotnet test thực thi code của project, nên trên một branch lạ nó cũng chạy code lạ.",
    when: [
      "Đang ở Manual mode và bị hỏi lặp lại cho cùng một lệnh build hay test.",
      "Auto mode cứ chặn một thao tác bình thường trong môi trường của bạn, như migrate database dev.",
      "Muốn bắt buộc hỏi trước một số lệnh ở mọi chế độ, như git push hay lệnh xóa dữ liệu.",
      "Không nới quyền chỉ để bỏ qua một lần xác nhận khi bạn chưa hiểu lệnh đó làm gì."
    ],
    steps: [
      "Mở /permissions để xem rule theo từng phạm vi và mục Recently blocked của auto mode. Shift+Tab chuyển qua lại giữa các chế độ, gồm Manual, acceptEdits, plan và auto.",
      "Viết rule theo cú pháp Tool(mẫu lệnh), đặt * sau subcommand: Bash(dotnet test *) cho phép mọi biến thể của dotnet test, còn Bash(dotnet *) cho phép mọi lệnh dotnet. Rule cho Bash và cho PowerShell là hai rule khác nhau.",
      "Rule cá nhân đặt trong .claude/settings.local.json; rule cho cả team đặt trong .claude/settings.json và commit. Deny rule có hiệu lực ngay, còn allow rule của project chỉ áp dụng sau khi từng người chấp nhận trust dialog cho thư mục.",
      "Ở Manual mode, chạy /fewer-permission-prompts để Claude quét transcript gần đây và đề xuất allowlist cho các lệnh chỉ đọc hay dùng. Duyệt danh sách trước khi áp dụng.",
      "Nếu auto mode chặn nhầm việc thường ngày, mô tả hạ tầng tin cậy trong khối autoMode của ~/.claude/settings.json, hoặc chạy /auto-mode-setup để Claude soạn nháp. Luôn giữ \"$defaults\" trong mỗi danh sách để không mất các quy tắc chặn có sẵn."
    ],
    examples: [
      { label: "Trong Claude Code · xem và quản lý quyền", code: "/permissions" },
      { label: "File · .claude/settings.json", code: "{\n  \"permissions\": {\n    \"allow\": [\"Bash(dotnet build *)\", \"Bash(dotnet test *)\", \"Bash(npm run lint *)\"],\n    \"ask\": [\"Bash(git push *)\"],\n    \"deny\": [\"Read(./.env)\", \"Read(./secrets/**)\"]\n  }\n}" },
      { label: "File · ~/.claude/settings.json (auto mode)", code: "{\n  \"autoMode\": {\n    \"environment\": [\n      \"$defaults\",\n      \"Source control: dev.azure.com/contoso và mọi repo trong đó\",\n      \"Database dev dùng chung: sql-dev.internal.contoso.vn, reset mỗi đêm\"\n    ],\n    \"allow\": [\n      \"$defaults\",\n      \"Chạy migration lên database dev là được phép; không bao giờ lên staging hay production\"\n    ]\n  }\n}" }
    ],
    tips: [
      "Deny rule có hiệu lực ở mọi chế độ, kể cả auto và bypassPermissions. Điều tuyệt đối không được xảy ra nên nằm trong deny rule chứ không chỉ trong lời dặn.",
      "Rule khớp với câu lệnh, không khớp với ý định. Bash(git push *) không bắt được git -C . push, và deny Read(./.env) không chặn một script tự mở file. Khi cần ranh giới thật sự, bật /sandbox.",
      "Lệnh ghép như npm test && git push chỉ chạy không hỏi khi mọi lệnh con đều được phép. Wrapper như timeout hay nice được bỏ qua khi so rule, còn npx hay docker exec thì không.",
      "bypassPermissions chỉ hợp lý trong container dùng xong bỏ. Trên máy làm việc hằng ngày, auto mode kèm deny rule là điểm cân bằng tốt hơn."
    ],
    sources: [
      { label: "Anthropic · Permission rules", url: "https://code.claude.com/docs/en/permissions" },
      { label: "Anthropic · Auto mode", url: "https://code.claude.com/docs/en/permission-modes#eliminate-permission-prompts-with-auto-mode" },
      { label: "Anthropic · Change the permission mode", url: "https://code.claude.com/docs/en/best-practices#change-the-permission-mode" }
    ]
  },
  {
    id: "enforce-rules",
    category: "advanced",
    level: "Nâng cao",
    title: "Biến luật bắt buộc thành hook và deny rule",
    summary: "Chuyển quy tắc không có ngoại lệ ra khỏi CLAUDE.md để Claude Code thực thi, không phụ thuộc model nhớ hay quên.",
    intro: "Mọi chỉ dẫn đều thuộc một trong hai loại. Loại không tất định: bạn viết, Claude đọc rồi tự quyết, như prompt, CLAUDE.md, skill. Loại tất định: bạn cấu hình, Claude Code bắt buộc thực thi, như hook, deny rule, managed settings. Hook là lệnh chạy ở những điểm cố định trong vòng làm việc: trước hoặc sau một tool call, khi Claude định kết thúc lượt, khi phiên bắt đầu.",
    benefit: "“Không sửa thư mục migrations” trong CLAUDE.md được tuân theo gần như mọi lần. Với migration đã chạy trên production, “gần như” là không đủ. Một PreToolUse hook trả exit code 2 chặn lần sửa đó mọi lúc, kèm thông báo giải thích để Claude đổi hướng, chẳng hạn tạo migration mới thay vì sửa migration cũ.",
    when: [
      "Đã thêm nhấn mạnh vào một dòng CLAUDE.md mà Claude vẫn thỉnh thoảng bỏ qua.",
      "Điều không bao giờ được xảy ra: sửa file sinh tự động, sửa migration đã phát hành, đọc file bí mật.",
      "Điều phải luôn xảy ra: format sau khi sửa, build sạch trước khi kết thúc lượt, chèn license header vào file mới.",
      "Không dùng cho sở thích có ngoại lệ hợp lý như “ưu tiên named export”; để Claude cân nhắc trong CLAUDE.md."
    ],
    steps: [
      "Liệt kê các quy tắc tuyệt đối đang nằm trong CLAUDE.md. Với mỗi quy tắc, chọn cơ chế: chặn đọc file hoặc chạy lệnh thì dùng deny rule; chặn sửa một đường dẫn thì dùng PreToolUse hook; bắt buộc kiểm tra trước khi xong thì dùng Stop hook.",
      "Viết script hook đọc JSON từ stdin, kiểm tra điều kiện, và khi cần chặn thì in lý do ra stderr rồi thoát với exit code 2. Claude nhận nội dung stderr làm phản hồi.",
      "Đăng ký hook trong .claude/settings.json với matcher phù hợp, như Edit|Write cho thao tác sửa file. Trường if, ví dụ Bash(git *), giúp hook chỉ chạy với những lệnh liên quan.",
      "Mở /hooks để xác nhận hook đã được nạp, rồi cố tình vi phạm: yêu cầu sửa một file trong Migrations và xem Claude bị chặn kèm lý do.",
      "Giữ tập luật nhỏ và commit cùng repo. Xóa những hook chỉ thể hiện sở thích; hook nào cũng có lúc chặn nhầm và cần người bảo trì."
    ],
    examples: [
      { label: "File · .claude/hooks/protect-migrations.sh", code: "#!/bin/bash\nfile=$(jq -r '.tool_input.file_path // empty')\nfile=\"${file//\\\\//}\"\nif [[ \"$file\" == */Migrations/* ]]; then\n  echo \"Migration đã phát hành không được sửa. Hãy tạo migration mới bằng dotnet ef migrations add.\" >&2\n  exit 2\nfi\nexit 0" },
      { label: "File · .claude/settings.json", code: "{\n  \"permissions\": {\n    \"deny\": [\n      \"Read(./.env)\",\n      \"Edit(/src/Api.Client/Generated/**)\",\n      \"Edit(/src/Infrastructure/Migrations/**)\"\n    ]\n  },\n  \"hooks\": {\n    \"PreToolUse\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [\n          { \"type\": \"command\", \"command\": \"\\\"$CLAUDE_PROJECT_DIR\\\"/.claude/hooks/protect-migrations.sh\" }\n        ]\n      }\n    ],\n    \"Stop\": [\n      {\n        \"hooks\": [\n          { \"type\": \"command\", \"command\": \"dotnet build src/Api --no-restore -v q 1>&2 || exit 2\" }\n        ]\n      }\n    ]\n  }\n}" },
      { label: "Prompt · để Claude tự viết và thử hook", code: "Viết một PreToolUse hook chặn mọi lần Edit hoặc Write vào thư mục Migrations, in lý do ra stderr và exit 2. Đăng ký trong .claude/settings.json, sau đó thử sửa một migration có sẵn để chứng minh hook chặn được." },
      { label: "Trong Claude Code · xem hook đã nạp", code: "/hooks" }
    ],
    tips: [
      "PreToolUse hook chặn được tool Edit và Write, nhưng Claude vẫn có thể đổi file bằng lệnh shell. Thêm Edit deny rule cho cùng đường dẫn; muốn giới hạn chắc chắn hơn nữa, bật sandbox.",
      "Với hook kiểm tra bảo mật như quét secret trước commit, thêm onFailure: \"block\" để hành động vẫn bị chặn khi chính hook gặp lỗi hoặc timeout.",
      "Nếu Stop hook chặn tám lần liên tiếp mà không có tool call nào ở giữa, Claude Code sẽ cho kết thúc lượt. Lệnh trong Stop hook nên chạy nhanh và in lỗi rõ ràng để Claude sửa được.",
      "Script mẫu dùng bash và jq; trên Windows, chạy qua Git Bash hoặc viết lại bằng Node.js. Đường dẫn trong tool_input có thể dùng dấu gạch ngược, nên chuẩn hóa trước khi so."
    ],
    sources: [
      { label: "Anthropic · Enforce the rules that can't have exceptions", url: "https://code.claude.com/docs/en/best-practices#enforce-the-rules-that-cant-have-exceptions" },
      { label: "Anthropic · Block edits to protected files", url: "https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files" },
      { label: "Anthropic · Hooks reference", url: "https://code.claude.com/docs/en/hooks" }
    ]
  },
  {
    id: "post-edit-locale-hook",
    category: "advanced",
    level: "Nâng cao",
    title: "Bắt thiếu bản dịch bằng PostToolUse hook",
    summary: "Phản hồi ngay sau khi Claude sửa file locale để khóa tiếng Anh mới không bị thiếu ở bản tiếng Việt.",
    intro: "Hook là đoạn chương trình Claude Code gọi khi một sự kiện xảy ra. PostToolUse chạy sau tool. Dùng nó cho quy ước có đáp án rõ ràng, ví dụ mỗi key cấp đầu trong en.json phải tồn tại trong vi.json của ứng dụng Angular.",
    benefit: "Nếu Claude vừa thêm shipment.onHold vào tiếng Anh, script có thể trả về đúng tên key còn thiếu ngay trong lượt sửa. Người review dành thời gian xem câu tiếng Việt có tự nhiên hay không. Việc đếm key giao cho chương trình thực hiện.",
    when: [
      "Quy ước có đáp án rõ ràng và kiểm tra được bằng script trong vài trăm mili giây.",
      "Lỗi hay lọt qua review vì nằm trong file dài, như thiếu key trong file dịch.",
      "Muốn Claude tự sửa ngay trong lượt đang làm thay vì để CI báo lỗi sau khi đã push.",
      "Không dùng cho kiểm tra chậm như chạy cả test suite sau mỗi lần sửa; việc đó hợp với Stop hook hoặc CI."
    ],
    steps: [
      "Mẫu này dành cho repo có Node.js 18+, hai file JSON phẳng ở src/assets/i18n/ và en.json là danh mục gốc. Với cấu trúc lồng nhau, cần so toàn bộ đường dẫn tới từng key lá. Nếu ứng dụng dùng thư mục khác, đổi đường dẫn trong script.",
      "Lưu script vào .claude/hooks/check-locales.mjs. Gộp PostToolUse vào .claude/settings.json của project. Lệnh mẫu dùng shell mặc định tương thích Bash; trên Windows có thể dùng Git Bash. Mở /hooks trong phiên mới để xác nhận matcher Edit|Write đã được nạp.",
      "Thử bằng một thay đổi local qua Edit vào en.json, chỉ thêm một key giả. Nếu vi.json còn thiếu, script trả exit code 2 và Claude nhận thông báo qua stderr. File vừa sửa vẫn còn trên đĩa, nên Claude có thể thêm bản dịch rồi thử lại.",
      "Kiểm tra tiếp khi hai file đã đủ key và khi sửa một file .ts. Hai trường hợp này phải kết thúc yên lặng. Giữ một phép kiểm tra tương tự trong CI nếu cả thay đổi bằng editor hoặc script ngoài Claude cũng cần được kiểm soát."
    ],
    examples: [
      { label: "File · .claude/settings.json", code: "{\n  \"hooks\": {\n    \"PostToolUse\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"node \\\"$CLAUDE_PROJECT_DIR/.claude/hooks/check-locales.mjs\\\"\"\n          }\n        ]\n      }\n    ]\n  }\n}" },
      { label: "File · .claude/hooks/check-locales.mjs", code: "import { readFile } from 'node:fs/promises';\nimport path from 'node:path';\nimport { fileURLToPath } from 'node:url';\n\nconst root = fileURLToPath(new URL('../../', import.meta.url));\nconst files = ['en', 'vi'].map(lang =>\n  path.join(root, 'src', 'assets', 'i18n', lang + '.json')\n);\nlet input = '';\nprocess.stdin.setEncoding('utf8');\nfor await (const chunk of process.stdin) input += chunk;\nconst touched = JSON.parse(input).tool_input?.file_path;\nif (touched && files.some(file => path.relative(file, touched) === '')) {\n  try {\n    const [en, vi] = await Promise.all(files.map(async file =>\n      JSON.parse(await readFile(file, 'utf8'))\n    ));\n    const missing = Object.keys(en).filter(key => !Object.hasOwn(vi, key));\n    if (missing.length) throw new Error('vi.json còn thiếu: ' + missing.join(', '));\n  } catch (error) {\n    console.error(error.message);\n    process.exitCode = 2;\n  }\n}" },
      { label: "Trong Claude Code · xem hook đã nạp", code: "/hooks" }
    ],
    tips: [
      "PostToolUse chạy sau khi file đã được ghi, nên exit 2 không hoàn tác thay đổi; nó chỉ đưa thông báo để Claude sửa tiếp. Muốn chặn trước khi ghi, dùng PreToolUse.",
      "Hook chạy trên mọi Edit và Write khớp matcher. Lọc sớm theo đường dẫn trong script và thoát ngay với file không liên quan để không làm chậm mọi lần sửa.",
      "Đường dẫn trong tool_input có thể khác dạng với đường dẫn bạn tự ghép, nhất là trên Windows. So sánh bằng path.relative như script mẫu thay vì so chuỗi trực tiếp.",
      "Giữ cùng phép kiểm tra trong CI. Hook chỉ bảo vệ những thay đổi Claude làm; thay đổi bằng editor hay script khác vẫn cần CI bắt."
    ],
    sources: [
      { label: "Anthropic · Tự động hóa với hooks", url: "https://code.claude.com/docs/en/hooks-guide" },
      { label: "Anthropic · Hook events, stdin và exit code", url: "https://code.claude.com/docs/en/hooks" }
    ]
  },
  {
    id: "debug-config",
    category: "advanced",
    level: "Nâng cao",
    title: "Chẩn đoán khi CLAUDE.md, hook hay MCP không có tác dụng",
    summary: "Kiểm tra những gì Claude Code thực sự đã nạp trước khi sửa câu chữ hay viết lại cấu hình.",
    intro: "Khi Claude làm như thể không biết một quy ước, nguyên nhân thường không phải model lơ là mà là cấu hình chưa được nạp: file đặt sai chỗ, glob của rule không khớp, hook có lỗi JSON, MCP server chưa đăng nhập. Claude Code có sẵn các lệnh để xem chính xác những gì đang có hiệu lực: /context, /memory, /hooks, /mcp, /permissions, /skills và /doctor.",
    benefit: "Sửa câu chữ trong CLAUDE.md cả buổi cũng vô ích nếu file đó không được nạp, chẳng hạn vì đặt ở thư mục không nằm trên đường dẫn của phiên. Kiểm tra theo thứ tự “đã nạp chưa, nạp lúc nào, có mâu thuẫn không” giúp tìm ra nguyên nhân trong vài phút thay vì đoán mò.",
    when: [
      "Claude bỏ qua một dòng trong CLAUDE.md hoặc rule mà bạn chắc đã viết rõ ràng.",
      "Hook không chạy, chạy hai lần, hoặc chặn những thứ không nên chặn.",
      "MCP server không xuất hiện, hoặc tool của nó báo lỗi xác thực.",
      "Sau khi nâng cấp Claude Code hoặc tổ chức lại thư mục .claude/."
    ],
    steps: [
      "Chạy /context all và xem mục Memory files để biết CLAUDE.md, CLAUDE.local.md nào đã nạp. CLAUDE.md ở thư mục con và rule theo paths chỉ nạp khi Claude chạm vào file khớp; lúc đó terminal hiện dòng Loaded kèm đường dẫn.",
      "Với hook, mở /hooks để xem hook đã đăng ký theo từng event. Thiếu hook thường do JSON lỗi, sai cấp lồng, hoặc thư mục chưa được tin. Thử chạy script bằng tay với một JSON mẫu qua stdin.",
      "Với MCP, mở /mcp xem trạng thái từng server và đăng nhập lại nếu cần. Với quyền, xem /permissions, đặc biệt mục Recently blocked của auto mode.",
      "Chạy /doctor để kiểm tra cài đặt, settings không parse được, extension tốn context, CLAUDE.md trùng lặp. Nếu nghi các chỉ dẫn mâu thuẫn nhau, chạy /doctor prompt-audit.",
      "Khi cần dấu vết chi tiết hơn, gõ /debug kèm mô tả vấn đề để bật debug log cho phiên và để Claude đọc log tìm nguyên nhân."
    ],
    examples: [
      { label: "Trong Claude Code · xem file chỉ dẫn đã nạp", code: "/context all" },
      { label: "Terminal · Bash, thử hook bằng tay", code: "echo '{\"tool_name\":\"Edit\",\"tool_input\":{\"file_path\":\"src/Infrastructure/Migrations/20261101_AddCarrier.cs\"}}' | bash .claude/hooks/protect-migrations.sh\necho \"exit=$?\"" },
      { label: "Trong Claude Code · kiểm tra cấu hình tổng thể", code: "/doctor" },
      { label: "Prompt · nhờ Claude tự chẩn đoán", code: "Rule trong .claude/rules/api-errors.md dường như không được áp dụng khi sửa controller. Kiểm tra glob trong paths so với đường dẫn thật của file, chữ hoa chữ thường, và có CLAUDE.md nào nói ngược lại không. Báo nguyên nhân kèm bằng chứng trước khi sửa." }
    ],
    tips: [
      "Repo có cả AGENTS.md và CLAUDE.md thì mặc định Claude không đọc AGENTS.md. Muốn dùng chung một file cho nhiều công cụ, thêm dòng @AGENTS.md vào CLAUDE.md.",
      "Hook InstructionsLoaded ghi lại file chỉ dẫn nào được nạp, lúc nào và vì sao, rất hữu ích khi gỡ lỗi rule theo paths.",
      "Để thử một CLAUDE.md mới ở thư mục con, tạo file từ shell rồi yêu cầu Claude đọc một file trong thư mục đó, thay vì nhờ Claude viết file rồi kiểm tra ngay trong cùng lượt.",
      "Shell profile in chữ ra màn hình (như ~/.bashrc có lệnh echo) là nguyên nhân phổ biến khiến JSON output của hook bị bỏ qua. Giữ profile yên lặng với shell không tương tác."
    ],
    sources: [
      { label: "Anthropic · Debug your configuration", url: "https://code.claude.com/docs/en/debug-your-config" },
      { label: "Anthropic · Troubleshoot memory issues", url: "https://code.claude.com/docs/en/memory#troubleshoot-memory-issues" }
    ]
  },
  {
    id: "git-worktree",
    category: "advanced",
    level: "Nâng cao",
    title: "Tách hai nhiệm vụ bằng Git worktree",
    summary: "Chạy nhiều phiên Claude Code trên các checkout riêng và kiểm soát commit xuất phát của từng phiên.",
    intro: "Git worktree cho phép một repo có nhiều thư mục làm việc, mỗi thư mục checkout một branch riêng. claude -w <tên> tạo worktree trong .claude/worktrees/ và mở phiên ngay trong đó. Dùng khi hai việc đủ độc lập để review riêng, chẳng hạn chỉnh bộ lọc vận đơn trong lúc viết test cho báo cáo doanh thu.",
    benefit: "Mỗi phiên chỉ thấy file của task mình, kể cả khi phiên kia đang sửa dở. Điều dễ bỏ sót là commit xuất phát: mặc định, worktree mới tạo từ nhánh mặc định trên remote, thường là main. Thay đổi chỉ có trên feature branch local hoặc chưa commit sẽ vắng mặt, trừ khi bạn đặt worktree.baseRef thành head.",
    when: [
      "Hai việc độc lập chạy cùng lúc: một phiên sửa bug, một phiên viết test cho module khác.",
      "Muốn chạy thử hoặc review một PR mà không đụng tới working tree đang làm dở.",
      "Thử hai cách hiện thực cho cùng một tính năng để so sánh.",
      "Không cần khi hai task chạm cùng file: làm tuần tự đỡ tốn công merge hơn."
    ],
    steps: [
      "Chọn hai task ít đụng cùng code. Mở hai terminal từ repo và chạy claude -w với một tên riêng cho mỗi task.",
      "Worktree là checkout mới: file bị gitignore như .env không có, dependency chưa được cài. Liệt kê các file nhỏ cần copy trong .worktreeinclude ở gốc repo, và ghi lệnh cài dependency trong CLAUDE.md để Claude tự chạy.",
      "Ở từng worktree, kiểm tra branch, HEAD và file cần thiết trước khi giao việc. Nếu task phải kế thừa feature branch local, đặt worktree.baseRef thành head hoặc tạo worktree bằng git từ đúng ref rồi chạy claude trong thư mục đó.",
      "Tách cả port và database test nếu chạy hai app cùng lúc; hai thư mục độc lập vẫn có thể ghi vào cùng một SQL Server.",
      "Khi thoát, Claude Code tự xóa worktree không có thay đổi; với worktree có tên hoặc có thay đổi, nó sẽ hỏi. Review, test và commit những gì cần giữ trước khi dọn."
    ],
    examples: [
      { label: "Terminal 1", code: "claude -w shipment-filter" },
      { label: "Terminal 2", code: "claude -w report-tests" },
      { label: "Terminal · mở PR #1234 trong worktree riêng", code: "claude --worktree \"#1234\"" },
      { label: "File · .worktreeinclude", code: ".env.local\nsrc/Api/appsettings.Local.json" },
      { label: "Prompt · kiểm tra trước khi sửa", code: "Đối chiếu branch và commit hiện tại với ticket. Tìm test project của báo cáo doanh thu, xác định database test và port mà nó dùng. Nếu trùng với phiên đang chạy app chính, đề xuất cách tách bằng cấu hình local hiện có." }
    ],
    tips: [
      ".worktreeinclude copy file chứ không tạo link, nên đừng đưa node_modules vào. Thư mục lớn dùng setting worktree.symlinkDirectories.",
      "Phiên claude -p --worktree thoát mà không hỏi gì, nên bạn tự dọn bằng git worktree remove.",
      "Auto memory dùng chung giữa các worktree của cùng repo, còn CLAUDE.local.md bị gitignore chỉ có ở worktree nơi bạn tạo nó.",
      "Desktop app chạy nhiều phiên song song, mỗi phiên một worktree. Từ terminal, claude agents (đang ở dạng preview) cho một màn hình theo dõi mọi phiên chạy nền trên máy."
    ],
    sources: [
      { label: "Anthropic · Git worktrees", url: "https://code.claude.com/docs/en/worktrees" },
      { label: "Anthropic · Run sessions in parallel", url: "https://code.claude.com/docs/en/best-practices#run-sessions-in-parallel" }
    ]
  },
  {
    id: "ef-query-baseline",
    category: "workflows",
    level: "Nâng cao",
    title: "Đo truy vấn EF Core trước khi tối ưu",
    summary: "Ghép log của một lần tải trang với LINQ tương ứng để kiểm tra giả thuyết N+1.",
    intro: "Khi màn hình danh sách vận đơn chậm, hãy dùng Claude để thiết kế phép đo trước khi giao sửa query. Một request chậm có thể xuất phát từ một câu SQL tốn thời gian, nhiều round trip ngắn, hoặc phần xử lý ngoài database. Ba trường hợp cần ba cách sửa khác nhau.",
    benefit: "Nếu tăng số vận đơn từ 5 lên 25 và thấy số lần đọc carrier cũng tăng theo, bạn có bằng chứng để điều tra N+1. Nếu mỗi request đều chỉ chạy hai câu SQL, thêm Include một cách máy móc có thể tăng dữ liệu truyền mà vẫn chưa giải thích được độ trễ.",
    when: [
      "Màn hình danh sách hoặc API chậm dần khi dữ liệu hay page size tăng.",
      "Nghi ngờ N+1 nhưng chưa có bằng chứng từ log.",
      "Trước khi thêm index, Include hay split query theo cảm tính.",
      "Khi profiler đã chỉ rõ một câu SQL chậm cụ thể, đi thẳng vào execution plan thay vì làm lại phép đo này."
    ],
    steps: [
      "Trên môi trường dev có SQL Server, chọn một bộ dữ liệu và giữ nguyên bộ lọc. Bật log lệnh SQL ở mức Information bằng cách gộp cấu hình mẫu bên dưới vào phần Logging hiện có. Nếu khó nhận ra query trong log, dùng TagWith gắn một nhãn cố định vào đoạn LINQ cần theo dõi.",
      "Chạy làm nóng, rồi lần lượt tải trang 5 và 25 bản ghi trên cùng bộ dữ liệu. Cho mỗi request, ghi số DbCommand, mẫu SQL lặp, thời gian DB và thời gian toàn request. Tách request chạy đồng thời để tránh đếm lẫn.",
      "Nhờ Claude ghép mẫu SQL với projection hoặc đoạn truy cập navigation property trong vòng lặp. Nếu chỉ một câu SQL chậm, xem execution plan với tham số đại diện trước khi đề xuất index.",
      "Áp dụng một thay đổi và đo lại với dữ liệu ban đầu. Kiểm tra cả nội dung, thứ tự, pagination và vận đơn thiếu carrier. Chỉ đưa con số thực đo vào PR, kèm điều kiện đo."
    ],
    examples: [
      { label: "File · phần Logging trong appsettings.Development.json", code: "{\n  \"Logging\": {\n    \"LogLevel\": {\n      \"Microsoft.EntityFrameworkCore.Database.Command\": \"Information\"\n    }\n  }\n}" },
      { label: "Prompt · thiết kế phép đo", code: "Màn hình danh sách chậm khi tăng page size. Đọc query EF Core và mapping sau khi materialize. Nêu hai giả thuyết có dấu hiệu quan sát khác nhau, rồi đề xuất cách dùng log DbCommand của một request để phân biệt. Chỉ thêm đo lường trên môi trường dev." },
      { label: "Prompt · đối chiếu sau khi sửa", code: "Đề xuất một thay đổi dựa trên mẫu SQL lặp đã xác nhận. So trước và sau theo số round trip, thời gian toàn request, danh sách mã vận đơn theo thứ tự và trường carrier khi null. Nếu thiếu phép đo nào, để trống con số đó và ghi cách lấy." }
    ],
    tips: [
      "Yêu cầu Claude thiết kế phép đo trước, sửa sau. Một cặp số liệu trước và sau trong cùng điều kiện là bằng chứng thuyết phục nhất cho một PR hiệu năng.",
      "Tắt log SQL mức Information khi đo xong; để lâu sẽ làm log dev ồn ào và lộ giá trị tham số.",
      "Cảnh giác với đề xuất áp AsNoTracking, Include hay split query hàng loạt. Mỗi thứ đều có đánh đổi; chỉ áp dụng cho truy vấn đã đo.",
      "Lưu log của hai lần đo vào file rồi @ vào prompt, thay vì để Claude chạy lại nhiều lần làm hội thoại dài thêm."
    ],
    sources: [
      { label: "Microsoft · Chẩn đoán hiệu năng EF Core", url: "https://learn.microsoft.com/en-us/ef/core/performance/performance-diagnosis" },
      { label: "Microsoft · Query tags trong EF Core", url: "https://learn.microsoft.com/en-us/ef/core/querying/tags" },
      { label: "Anthropic · Best practices cho Claude Code", url: "https://code.claude.com/docs/en/best-practices" }
    ]
  },
  {
    id: "diff-pipeline",
    category: "advanced",
    level: "Nâng cao",
    title: "Viết mô tả PR từ staged diff",
    summary: "Biến đúng phần thay đổi đã stage thành bản nháp PR, rồi bổ sung lý do và kết quả test thực tế.",
    intro: "Với claude -p, bạn có thể đưa văn bản qua stdin và nhận câu trả lời ngay tại terminal. Dùng khi đã chọn xong các file cho một commit và muốn Claude diễn giải thay đổi theo hành vi người dùng. Một staged diff chỉ mô tả phần đang nằm trong index.",
    benefit: "Hai dòng thêm vào điều kiện WHERE có thể đáng giải thích hơn cả file snapshot dài. Cho Claude biết mục đích nghiệp vụ và giới hạn chứng cứ giúp bản nháp tập trung vào điều reviewer cần xác nhận.",
    when: [
      "Đã stage xong một commit hoặc hoàn tất branch, cần bản nháp mô tả PR hay commit message.",
      "Muốn mô tả thay đổi theo hành vi người dùng thay vì liệt kê file.",
      "Viết release note hoặc changelog từ một range commit.",
      "Không dùng khi bạn chưa tự đọc diff: một bản nháp trôi chảy rất dễ che đi việc chưa review."
    ],
    steps: [
      "Xem danh sách file đã stage. Nếu danh sách rỗng, chưa có đầu vào cho lệnh mẫu. Nếu PR gồm nhiều commit, so toàn branch với base thật bằng git diff origin/main...HEAD khi base là origin/main.",
      "Rà diff trước khi gửi và bỏ file sinh tự động không liên quan khỏi phạm vi mô tả. Ghi rõ yêu cầu gốc trong prompt vì lý do nghiệp vụ thường không thể suy ra chắc chắn từ code.",
      "Đọc bản nháp cạnh diff. Tách test xuất hiện trong thay đổi khỏi test đã chạy, rồi tự bổ sung kết quả local hoặc CI mà bạn đã xem trước khi đăng PR."
    ],
    examples: [
      { label: "Terminal · kiểm tra phạm vi", code: "git diff --cached --name-status" },
      { label: "Terminal · dựng bản nháp từ index", code: "git diff --cached | claude -p \"Mục tiêu của ticket là giữ bộ lọc trạng thái sau khi reload. Từ staged diff sau, viết ba đoạn ngắn: hành vi thay đổi, ảnh hưởng tới người dùng cũ, điều reviewer nên thử. Ghi rõ nếu diff thiếu bằng chứng. Chỉ mô tả các test có trong diff; để tôi bổ sung kết quả đã chạy.\"" },
      { label: "Terminal · xem phạm vi branch đã commit", code: "git diff --stat origin/main...HEAD" }
    ],
    tips: [
      "Đọc bản nháp kỹ như đọc code. Agent viết mô tả PR rất thuyết phục, và đưa cho người khác đọc thứ bạn chưa kiểm chứng là thiếu tôn trọng thời gian của reviewer.",
      "Diff lớn nên được lọc trước, ví dụ git diff --cached -- src/, hoặc loại file sinh tự động trước khi pipe.",
      "Luôn đưa mục tiêu của ticket vào prompt; lý do nghiệp vụ hiếm khi suy ra chắc chắn từ code.",
      "Trong phiên tương tác, sau khi duyệt mô tả, bạn có thể nhờ Claude mở PR trực tiếp bằng gh thay vì copy qua lại."
    ],
    sources: [
      { label: "Anthropic · CLI reference", url: "https://code.claude.com/docs/en/cli-reference" },
      { label: "Git · Các phạm vi của git diff", url: "https://git-scm.com/docs/git-diff" }
    ]
  },
  {
    id: "structured-release-notes",
    category: "advanced",
    level: "Nâng cao",
    title: "Đưa kết quả Claude vào script bằng JSON Schema",
    summary: "Đọc structured_output và kiểm tra lại bằng chứng trước khi dùng kết quả cho một bước tự động.",
    intro: "Ở print mode, --json-schema cho phép yêu cầu kết quả theo một cấu trúc cố định. Dùng khi chương trình phía sau cần đọc field cụ thể, chẳng hạn tổng hợp ghi chú release thành danh sách ticket cần người phụ trách database xem lại.",
    benefit: "Giá trị unknown cho phép giữ đúng một khoảng trống thông tin. Ghi chú nói “chưa có thông tin về migration” khác hẳn “đã xác nhận không cần migration”. Nếu chỉ cho chọn có hoặc không, script rất dễ biến một suy đoán thành quyết định rollout.",
    when: [
      "Kết quả của Claude được một script hay bước CI đọc tiếp, không chỉ để người đọc.",
      "Cần phân loại hàng loạt ghi chú, ticket hay log thành các field cố định.",
      "Muốn giữ trạng thái “chưa đủ thông tin” tách bạch khỏi có và không.",
      "Không cần schema khi người đọc trực tiếp kết quả; văn bản thường dễ đọc hơn."
    ],
    steps: [
      "Xác định trước field mà bước tiếp theo thực sự dùng. Mẫu dưới đây cần mã ticket, trạng thái migration và một câu làm bằng chứng. Dùng dữ liệu giả lập để thử trong PowerShell 7.3+ với Claude CLI đã đăng nhập.",
      "Kết hợp --output-format json với --json-schema. Đọc structured_output trong object ngoài cùng của CLI. Kiểm tra exit code, trạng thái lỗi và sự hiện diện của field trước khi dùng kết quả.",
      "Đối chiếu evidence với ghi chú gốc. Việc trích được một câu có thật mới chỉ kiểm tra nguồn; người phụ trách vẫn cần xem câu đó có đủ để kết luận required hay none hay không.",
      "Chạy lại bằng hai ghi chú cuối bài. Chỉ dùng cho bước tổng hợp khi cả ca rõ ràng và ca còn thiếu thông tin đều cho kết quả đúng. Chuyển unknown vào danh sách cần đọc lại. Với dữ liệu mẫu, LOG-43 phải cho required và LOG-44 phải cho unknown."
    ],
    examples: [
      { label: "Terminal · PowerShell 7.3+", code: "$schema = '{\"type\":\"object\",\"properties\":{\"ticket\":{\"type\":\"string\"},\"migration\":{\"enum\":[\"required\",\"none\",\"unknown\"]},\"evidence\":{\"type\":\"string\"}},\"required\":[\"ticket\",\"migration\",\"evidence\"],\"additionalProperties\":false}'\n$note = 'LOG-42: Đổi thứ tự cột trong file CSV. Chưa có thông tin về database migration.'\n$prompt = 'Trích ticket và một đoạn nguyên văn làm evidence. Với migration, dùng unknown nếu ghi chú chưa đủ để kết luận.'\n$raw = $note | claude -p --output-format json --json-schema $schema $prompt\nif ($LASTEXITCODE -ne 0) { throw 'Claude CLI báo lỗi.' }\n$run = ($raw -join [Environment]::NewLine) | ConvertFrom-Json -ErrorAction Stop\n$item = $run.structured_output\nif (!$item -or $run.is_error) { throw 'Chưa nhận được structured output hợp lệ.' }\nif (!$item.evidence -or !$note.Contains($item.evidence)) { throw 'Cần đối chiếu evidence với ghi chú gốc.' }\n$item" },
      { label: "Dữ liệu thử · thay nội dung của $note, chạy từng dòng riêng", code: "LOG-43: Bản phát hành yêu cầu chạy database migration AddCarrierCode trước khi mở tính năng.\nLOG-44: Chỉnh cách hiển thị tên hãng vận chuyển trên trang chi tiết." }
    ],
    tips: [
      "Luôn có giá trị unknown hoặc null cho field mang tính quyết định. Ép chọn có hoặc không biến suy đoán thành dữ kiện.",
      "Kiểm tra structured_output có mặt trước khi dùng: khi Claude từ chối hoặc gặp lỗi, field này không tồn tại trong kết quả.",
      "Trong pipeline, cân nhắc --bare để bỏ qua hook, skill và CLAUDE.md trên máy chạy, giúp kết quả ổn định hơn; khi đó xác thực lấy từ ANTHROPIC_API_KEY.",
      "Giới hạn chi phí cho mỗi run tự động bằng --max-turns hoặc --max-budget-usd."
    ],
    sources: [
      { label: "Anthropic · Structured outputs trong print mode", url: "https://code.claude.com/docs/en/headless" },
      { label: "Anthropic · CLI reference", url: "https://code.claude.com/docs/en/cli-reference" }
    ]
  },
  {
    id: "batch-migration",
    category: "advanced",
    level: "Nâng cao",
    title: "Thay đổi hàng loạt với /batch và vòng lặp claude -p",
    summary: "Chia một thay đổi cơ học trên nhiều file thành các đơn vị độc lập, thử trên vài file rồi mới chạy toàn bộ.",
    intro: "Có những việc lặp lại trên hàng chục file: chuyển sang logger mới, đổi mọi handler sang response helper v2, cập nhật cú pháp test sau khi nâng thư viện. Trong phiên tương tác, /batch khảo sát codebase, chia việc thành 5 tới 30 đơn vị, cho bạn duyệt kế hoạch, rồi chạy mỗi đơn vị trong một worktree riêng. Ngoài phiên, một vòng lặp shell gọi claude -p cho từng file cho bạn toàn quyền kiểm soát.",
    benefit: "Làm tuần tự trong một phiên, tới file thứ hai mươi hội thoại đã rất dài và một lỗi giữa chừng khó tách ra. Chia thành đơn vị độc lập giúp mỗi phần có context sạch, thất bại ở một file không kéo theo file khác, và bạn review được theo từng phần nhỏ.",
    when: [
      "Thay đổi cơ học, lặp lại, mỗi file tự đứng được: đổi API logger, đổi namespace, cập nhật attribute.",
      "Số file đủ nhiều để làm tay mất cả ngày, nhưng quy tắc biến đổi đã rõ ràng.",
      "Có phép kiểm tra cho từng đơn vị, như build hoặc test của project chứa file.",
      "Không dùng khi các file phụ thuộc chặt vào nhau hoặc quy tắc còn đang bàn: làm thủ công vài file trước để chốt quy tắc."
    ],
    steps: [
      "Cùng Claude làm 2–3 file đầu tiên trong phiên thường. Từ đó viết ra quy tắc biến đổi và một ví dụ trước/sau làm chuẩn.",
      "Trong phiên tương tác, chạy /batch kèm mô tả thay đổi. Đọc kế hoạch chia đơn vị, chỉnh nếu có đơn vị quá lớn hoặc phụ thuộc nhau, rồi duyệt. Mỗi đơn vị chạy trong worktree riêng và mở PR hoặc báo lại kết quả.",
      "Khi cần chạy từ script hay CI, dùng vòng lặp claude -p: giới hạn tool bằng --allowedTools, thêm --permission-mode dontAsk để từ chối mọi thứ ngoài danh sách, đặt --max-turns, và yêu cầu Claude trả lời đúng OK hoặc FAIL.",
      "Chạy thử trên ba file trước. Đọc diff, sửa prompt cho những chỗ sai, rồi mới chạy phần còn lại.",
      "Gom các file FAIL để xử lý thủ công hoặc với prompt riêng. Cuối cùng build và test toàn solution."
    ],
    examples: [
      { label: "Trong Claude Code · chia và chạy song song", code: "/batch chuyển mọi controller trong src/Api/Controllers từ ILogger.LogError(string) sang structured logging theo mẫu trong ShipmentController.cs; mỗi controller phải build và test xanh" },
      { label: "Terminal · Bash, chạy thử trên ba file", code: "for f in $(head -3 files.txt); do\n  claude -p \"Chuyển $f sang structured logging theo mẫu trong src/Api/Controllers/ShipmentController.cs. Chạy dotnet build src/Api. Trả lời đúng một từ: OK hoặc FAIL.\" \\\n    --allowedTools \"Read,Edit,Bash(dotnet build *)\" \\\n    --permission-mode dontAsk \\\n    --max-turns 15\ndone" },
      { label: "Terminal · PowerShell, cùng vòng lặp", code: "Get-Content files.txt | Select-Object -First 3 | ForEach-Object {\n  claude -p \"Chuyển $_ sang structured logging theo mẫu trong src/Api/Controllers/ShipmentController.cs. Chạy dotnet build src/Api. Trả lời đúng một từ: OK hoặc FAIL.\" --allowedTools \"Read,Edit,Bash(dotnet build *)\" --permission-mode dontAsk --max-turns 15\n}" }
    ],
    tips: [
      "Trên Windows, nếu Claude chạy lệnh qua PowerShell tool thì rule Bash(...) không khớp. Thêm rule PowerShell tương ứng vào --allowedTools.",
      "Chạy nhiều claude -p song song trên cùng một checkout dễ ghi đè lẫn nhau khi build. Chạy tuần tự, hoặc cho mỗi tiến trình một worktree.",
      "Một run chạm giới hạn --max-turns sẽ kết thúc bằng lỗi thay vì OK hay FAIL. Ghi lại những file đó để xử lý riêng.",
      "Nhiều PR nhỏ dễ review hơn một PR khổng lồ. Với /batch đây là mặc định; với vòng lặp tự viết, commit theo từng file hoặc từng nhóm."
    ],
    sources: [
      { label: "Anthropic · Run Claude from a script", url: "https://code.claude.com/docs/en/best-practices#run-claude-from-a-script" },
      { label: "Anthropic · Run sessions in parallel", url: "https://code.claude.com/docs/en/best-practices#run-sessions-in-parallel" },
      { label: "Anthropic · Run Claude Code programmatically", url: "https://code.claude.com/docs/en/headless" }
    ]
  },
  {
    id: "unattended-runs",
    category: "advanced",
    level: "Nâng cao",
    title: "Để Claude làm việc khi bạn vắng mặt",
    summary: "Trước khi để một phiên tự chạy, trả lời đủ năm câu: xong là gì, kiểm tra thế nào, được chạm vào đâu, điều gì dừng nó, ai duyệt kết quả.",
    intro: "Claude Code có nhiều cách chạy mà không cần bạn ngồi canh: /loop lặp một prompt theo chu kỳ trong phiên đang mở, /goal giữ phiên làm tới khi đạt điều kiện, /schedule tạo tác vụ định kỳ chạy trên cloud kể cả khi laptop đã tắt, còn claude -p chạy trong CI. Điểm chung của chúng: khi bạn vắng mặt, mọi thiếu sót về bối cảnh không có ai kịp sửa.",
    benefit: "Để Claude trông CI của branch mỗi 15 phút, tự đọc log khi đỏ và đẩy bản sửa, bạn rảnh tay làm việc khác cả buổi chiều. Nhưng một phiên chạy qua đêm với giả định sai sẽ xây cả đêm trên giả định đó. Năm câu hỏi trước khi rời bàn phím là khác biệt giữa sáng hôm sau có một PR tốt và có cả loạt commit phải revert.",
    when: [
      "Chờ CI hoặc review: /loop kiểm tra định kỳ và xử lý các lỗi đơn giản.",
      "Việc dài có điều kiện kết thúc đo được, như làm xanh toàn bộ test sau khi nâng framework: /goal.",
      "Việc định kỳ không phụ thuộc máy của bạn, như rà dependency mỗi sáng thứ Hai: /schedule.",
      "Không để chạy một mình những việc chạm production, dữ liệu thật hay thứ không thể hoàn tác."
    ],
    steps: [
      "Xong là gì? Viết điều kiện đo được: test cụ thể xanh, spec đã hiện thực đủ, hàng đợi rỗng.",
      "Tự kiểm tra thế nào? Cần test suite, Stop hook hoặc một bước review để Claude không dừng ở “trông có vẻ xong”.",
      "Được chạm vào đâu? Deny rule, worktree riêng, một branch duy nhất được push. Bảo vệ main bằng branch policy trên GitHub hoặc Azure Repos mà tác vụ không thể vượt qua.",
      "Điều gì dừng nó? Giới hạn lượt trong điều kiện /goal, --max-turns hoặc --max-budget-usd với claude -p, spend limit của tài khoản.",
      "Kết quả đi đâu và ai duyệt? Một PR, comment hoặc bản tóm tắt; một người duyệt merge, deploy và mọi thứ không hoàn tác được. Theo dõi vài lần chạy đầu trước khi tin tưởng hẳn."
    ],
    examples: [
      { label: "Trong Claude Code · trông CI của branch", code: "/loop 15m kiểm tra pipeline của branch hiện tại. Nếu đỏ, đọc log của job fail đầu tiên; nếu là lỗi test hoặc build do thay đổi trên branch này thì sửa rồi push. Nếu lỗi do hạ tầng CI, chỉ báo lại, không sửa." },
      { label: "Trong Claude Code · làm tới khi đạt điều kiện", code: "/goal dotnet test toàn solution exit 0 sau khi nâng lên .NET 10, không xóa hay skip test nào, không sửa file trong tests/Fixtures; hoặc dừng sau 30 lượt và tóm tắt phần còn lại" },
      { label: "Trong Claude Code · tác vụ định kỳ trên cloud", code: "/schedule mỗi sáng thứ Hai lúc 8:00, liệt kê package NuGet và npm có bản vá bảo mật mới, mở draft PR nâng các bản patch và ghi chú bản nào cần người xem" }
    ],
    tips: [
      "Mỗi lần /loop chạy là thêm một lượt vào cùng phiên. Đừng để loop chạy trong phiên đã rất dài; mở một phiên mới chuyên để trông CI.",
      "/schedule cần đăng nhập bằng tài khoản claude.ai chứ không dùng API key. Theo dõi vài lần chạy đầu của một tác vụ mới trước khi để nó tự chạy hẳn.",
      "Câu “đừng push khi tôi chưa review” trong hội thoại có thể mất khi nén. Với việc chạy không người theo dõi, dùng ask hoặc deny rule cho git push.",
      "Việc chạy nền vẫn tiêu usage: loop, bước kiểm tra goal sau mỗi lượt và subagent nền đều gửi request kể cả khi bạn không gõ gì."
    ],
    sources: [
      { label: "Anthropic · Let Claude run without you", url: "https://code.claude.com/docs/en/best-practices#let-claude-run-without-you" },
      { label: "Anthropic · Run prompts on a schedule", url: "https://code.claude.com/docs/en/scheduled-tasks" },
      { label: "Anthropic · Keep Claude working toward a goal", url: "https://code.claude.com/docs/en/goal" }
    ]
  }
];
