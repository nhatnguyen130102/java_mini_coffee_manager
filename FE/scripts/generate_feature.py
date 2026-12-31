#!/usr/bin/env python3
"""
Generator tạo feature FE chuẩn theo mẫu `src/features/user` từ mã nguồn Spring Boot BE.

Cách dùng:
    python scripts/generate_feature.py --list
    python scripts/generate_feature.py Category Product --dry-run
    python scripts/generate_feature.py Category
    python scripts/generate_feature.py --all
    python scripts/generate_feature.py --all --force
    python scripts/generate_feature.py --all --no-sidebar
"""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional, Tuple


# Đường dẫn mặc định theo cấu trúc repo: <root>/FE/scripts/generate_feature.py
SCRIPT_DIR = Path(__file__).resolve().parent
FE_DIR = SCRIPT_DIR.parent
REPO_ROOT = FE_DIR.parent
BE_JAVA_DIR = REPO_ROOT / "BE" / "src" / "main" / "java" / "com" / "example" / "demo"
FE_SRC_DIR = FE_DIR / "src"
FE_FEATURES_DIR = FE_SRC_DIR / "features"
ROUTE_PATHS_FILE = FE_SRC_DIR / "app" / "router" / "route-paths.ts"
ROUTER_INDEX_FILE = FE_SRC_DIR / "app" / "router" / "index.tsx"
SIDEBAR_FILE = FE_SRC_DIR / "components" / "layout" / "app-sidebar.tsx"

# Các controller không phải CRUD entity
SKIP_CONTROLLERS = {"AuthController", "BaseController"}

# Nhãn tiếng Việt cho các entity hiện có trong BE
ENTITY_LABELS_VI: Dict[str, str] = {
    "AttendanceRecord": "Chấm công",
    "Category": "Danh mục",
    "Employee": "Nhân viên",
    "EmployeeNotification": "Thông báo nhân viên",
    "EmployeeReward": "Khen thưởng",
    "EmployeeSchedule": "Lịch làm việc",
    "EmployeeViolation": "Vi phạm",
    "Ingredient": "Nguyên liệu",
    "InventoryTransaction": "Giao dịch kho",
    "Notification": "Thông báo",
    "Order": "Đơn hàng",
    "OrderItem": "Chi tiết đơn hàng",
    "Payment": "Thanh toán",
    "Payroll": "Bảng lương",
    "PayrollDetail": "Chi tiết bảng lương",
    "Position": "Chức vụ",
    "Product": "Sản phẩm",
    "ProductRecipe": "Công thức pha chế",
    "Role": "Vai trò",
    "SalaryStructure": "Cơ cấu lương",
    "Supplier": "Nhà cung cấp",
    "User": "Người dùng",
    "WorkShift": "Ca làm việc",
    "Unit":"Đơn vị tính"
}

FIELD_LABELS_VI: Dict[str, str] = {
    "id": "ID",
    "code": "Mã",
    "name": "Tên",
    "title": "Tiêu đề",
    "description": "Mô tả",
    "content": "Nội dung",
    "active": "Trạng thái",
    "status": "Trạng thái",
    "createdAt": "Ngày tạo",
    "updatedAt": "Ngày cập nhật",
    "createdBy": "Người tạo",
    "updatedBy": "Người cập nhật",
    "price": "Giá bán",
    "costPrice": "Giá vốn",
    "unit": "Đơn vị",
    "imageUrl": "Hình ảnh",
    "isAvailable": "Còn bán",
    "email": "Email",
    "phoneNumber": "Số điện thoại",
    "phone": "Số điện thoại",
    "address": "Địa chỉ",
    "fullName": "Họ tên",
    "username": "Tên đăng nhập",
    "password": "Mật khẩu",
    "note": "Ghi chú",
    "notes": "Ghi chú",
    "quantity": "Số lượng",
    "amount": "Số tiền",
    "totalAmount": "Tổng tiền",
    "date": "Ngày",
    "startTime": "Giờ bắt đầu",
    "endTime": "Giờ kết thúc",
    "dateOfBirth": "Ngày sinh",
    "hireDate": "Ngày vào làm",
    "type": "Loại",
    "parent": "Danh mục cha",
    "category": "Danh mục",
    "role": "Vai trò",
    "employee": "Nhân viên",
    "position": "Chức vụ",
    "product": "Sản phẩm",
    "order": "Đơn hàng",
    "supplier": "Nhà cung cấp",
    "ingredient": "Nguyên liệu",
    "workShift": "Ca làm việc",
    "payroll": "Bảng lương",
    "notification": "Thông báo",
    "isRead": "Đã đọc",
}

JAVA_INT_TYPES = {"Integer", "int", "Long", "long", "Short", "short", "Byte", "byte"}
JAVA_FLOAT_TYPES = {"BigDecimal", "Double", "double", "Float", "float"}
JAVA_BOOL_TYPES = {"Boolean", "boolean"}
JAVA_DATE_TYPES = {"LocalDate"}
JAVA_DATETIME_TYPES = {"LocalDateTime", "Instant", "OffsetDateTime", "ZonedDateTime"}
JAVA_TIME_TYPES = {"LocalTime"}

BASE_ENTITY_FIELDS = {"id", "code", "active", "createdAt", "createdBy", "updatedAt", "updatedBy"}
SKIP_FORM_FIELDS = BASE_ENTITY_FIELDS | {"password"}


@dataclass
class JavaField:
    name: str
    java_type: str
    nullable: bool = True
    is_relation: bool = False
    max_length: Optional[int] = None
    is_readonly: bool = False
    is_collection: bool = False


@dataclass
class EntitySpec:
    name: str  # PascalCase, e.g. Category
    controller_name: str
    api_path: str  # e.g. /categories
    route_path: str  # e.g. /categories
    route_const: str  # e.g. CATEGORIES
    feature_dir_name: str  # kebab-case, e.g. category
    label_vi: str
    fields: List[JavaField] = field(default_factory=list)
    filter_string_fields: List[str] = field(default_factory=list)
    filter_bool_fields: List[str] = field(default_factory=list)

    @property
    def camel(self) -> str:
        return self.name[0].lower() + self.name[1:]

    @property
    def kebab(self) -> str:
        return to_kebab(self.name)

    @property
    def plural_pascal(self) -> str:
        return to_pascal(self.api_path.strip("/").replace("-", "_"))

    @property
    def snake_upper(self) -> str:
        return to_snake_upper(self.name)


# ---------------------------------------------------------------------------
# String helpers
# ---------------------------------------------------------------------------

def to_kebab(name: str) -> str:
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", name)
    s = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1-\2", s)
    return s.lower().replace("_", "-")


def to_snake_upper(name: str) -> str:
    return to_kebab(name).replace("-", "_").upper()


def to_pascal(name: str) -> str:
    parts = re.split(r"[-_\s]+", name)
    return "".join(p[:1].upper() + p[1:] for p in parts if p)


def humanize_field(name: str) -> str:
    if name in FIELD_LABELS_VI:
        return FIELD_LABELS_VI[name]
    spaced = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", name)
    return spaced[:1].upper() + spaced[1:]


def strip_java_comments(code: str) -> str:
    code = re.sub(r"/\*.*?\*/", "", code, flags=re.S)
    code = re.sub(r"//.*?$", "", code, flags=re.M)
    return code


def extract_api_path(controller_code: str, entity_name: str) -> str:
    m = re.search(r'@RequestMapping\s*\(\s*"([^"]+)"\s*\)', controller_code)
    if m:
        raw = m.group(1).strip()
        for prefix in ("/admin/api", "/api"):
            if raw.startswith(prefix):
                raw = raw[len(prefix):]
                break
        if not raw.startswith("/"):
            raw = "/" + raw
        return raw.rstrip("/") or f"/{to_kebab(entity_name)}s"
    return f"/{to_kebab(entity_name)}s"


def extract_class_body(code: str, class_name: str) -> str:
    m = re.search(rf"\bclass\s+{re.escape(class_name)}\b[^{{]*\{{", code)
    if not m:
        return ""
    start = m.end()
    depth = 1
    i = start
    while i < len(code) and depth > 0:
        if code[i] == "{":
            depth += 1
        elif code[i] == "}":
            depth -= 1
        i += 1
    return code[start : i - 1]


def parse_java_fields(class_body: str) -> List[JavaField]:
    """Parse top-level private fields (bỏ qua method body)."""
    fields: List[JavaField] = []
    # Lọc các dòng ở depth == 0 trong class body
    depth = 0
    top_lines: List[str] = []
    for line in class_body.splitlines():
        if depth == 0:
            top_lines.append(line)
        depth += line.count("{") - line.count("}")

    block = "\n".join(top_lines)
    pattern = re.compile(
        r"((?:\s*@[A-Za-z0-9_.]+\s*(?:\([^)]*\))?)*)\s*"
        r"private\s+(?:final\s+)?([A-Za-z0-9_<>,\s\[\]?]+?)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*(?:=[^;]+)?;",
        re.S,
    )

    for m in pattern.finditer(block):
        annotations = m.group(1) or ""
        raw_type = re.sub(r"\s+", "", m.group(2))
        fname = m.group(3)

        if fname == "serialVersionUID" or "@Transient" in annotations:
            continue

        is_collection = bool(re.match(r"^(List|Set|Collection|Map)<", raw_type))
        if "@OneToMany" in annotations or "@ManyToMany" in annotations or is_collection:
            continue

        is_relation = "@ManyToOne" in annotations or "@OneToOne" in annotations
        nullable = True
        if "nullable=false" in annotations.replace(" ", "") or "optional=false" in annotations.replace(" ", ""):
            nullable = False

        max_length: Optional[int] = None
        ml = re.search(r"length\s*=\s*(\d+)", annotations)
        if ml:
            max_length = int(ml.group(1))

        is_readonly = "READ_ONLY" in annotations or fname in BASE_ENTITY_FIELDS

        fields.append(
            JavaField(
                name=fname,
                java_type=raw_type,
                nullable=nullable,
                is_relation=is_relation,
                max_length=max_length,
                is_readonly=is_readonly,
                is_collection=is_collection,
            )
        )

    return fields


def parse_filter_fields(entity_name: str) -> Tuple[List[str], List[str]]:
    camel = entity_name[0].lower() + entity_name[1:]
    filter_file = BE_JAVA_DIR / "viewModel" / f"{camel}VM" / f"{entity_name}Filter.java"
    if not filter_file.exists():
        return [], []

    code = strip_java_comments(filter_file.read_text(encoding="utf-8"))
    body = extract_class_body(code, f"{entity_name}Filter")
    parsed = parse_java_fields(body)

    str_fields = [f.name for f in parsed if f.java_type == "String"]
    bool_fields = [f.name for f in parsed if f.java_type in JAVA_BOOL_TYPES]
    return str_fields, bool_fields


def discover_entities() -> List[EntitySpec]:
    controllers_dir = BE_JAVA_DIR / "controller"
    if not controllers_dir.exists():
        raise FileNotFoundError(f"Không tìm thấy thư mục controller: {controllers_dir}")

    specs: List[EntitySpec] = []
    for ctrl_path in sorted(controllers_dir.glob("*Controller.java")):
        ctrl_name = ctrl_path.stem
        if ctrl_name in SKIP_CONTROLLERS:
            continue

        code = strip_java_comments(ctrl_path.read_text(encoding="utf-8"))
        # Chỉ lấy controller kế thừa BaseController<Entity, ...>
        bm = re.search(r"extends\s+BaseController\s*<\s*([A-Za-z0-9_]+)", code)
        entity_name = bm.group(1) if bm else ctrl_name[: -len("Controller")]

        api_path = extract_api_path(code, entity_name)
        route_path = api_path
        route_const = to_snake_upper(api_path.strip("/").replace("-", "_"))
        feature_dir = to_kebab(entity_name)

        entity_file = BE_JAVA_DIR / "entity" / f"{entity_name}.java"
        entity_fields: List[JavaField] = []
        if entity_file.exists():
            ecode = strip_java_comments(entity_file.read_text(encoding="utf-8"))
            ebody = extract_class_body(ecode, entity_name)
            entity_fields = parse_java_fields(ebody)

        str_filters, bool_filters = parse_filter_fields(entity_name)

        # Fallback: nếu Filter không có string field, lấy string field đầu tiên của entity
        if not str_filters:
            str_filters = [
                f.name
                for f in entity_fields
                if f.java_type == "String" and not f.is_relation and f.name != "imageUrl"
            ][:3]

        specs.append(
            EntitySpec(
                name=entity_name,
                controller_name=ctrl_name,
                api_path=api_path,
                route_path=route_path,
                route_const=route_const,
                feature_dir_name=feature_dir,
                label_vi=ENTITY_LABELS_VI.get(entity_name, entity_name),
                fields=entity_fields,
                filter_string_fields=str_filters,
                filter_bool_fields=bool_filters,
            )
        )

    return specs


# ---------------------------------------------------------------------------
# Type mapping helpers
# ---------------------------------------------------------------------------

def java_to_ts_type(f: JavaField) -> str:
    if f.is_relation:
        return "EntityRef"
    t = f.java_type
    if t == "String" or t in JAVA_DATE_TYPES or t in JAVA_DATETIME_TYPES or t in JAVA_TIME_TYPES:
        return "string"
    if t in JAVA_INT_TYPES or t in JAVA_FLOAT_TYPES:
        return "number"
    if t in JAVA_BOOL_TYPES:
        return "boolean"
    return "string"


def field_display_type(f: JavaField) -> str:
    if f.java_type in JAVA_BOOL_TYPES:
        return "boolean"
    if f.java_type in JAVA_DATE_TYPES:
        return "date"
    if f.java_type in JAVA_DATETIME_TYPES:
        return "datetime"
    if f.java_type in JAVA_INT_TYPES or f.java_type in JAVA_FLOAT_TYPES:
        return "number"
    return "text"


def is_money_field(name: str) -> bool:
    return bool(re.search(r"(price|amount|salary|wage|bonus|fine|total|cost|fee|discount)", name, re.I))


def field_sort_priority(f: JavaField) -> int:
    if f.name in ("name", "title"):
        return 0
    if f.name in ("status", "type"):
        return 1
    if not f.is_relation and f.java_type == "String":
        return 2
    if f.java_type in JAVA_INT_TYPES or f.java_type in JAVA_FLOAT_TYPES:
        return 3
    if f.java_type in JAVA_BOOL_TYPES:
        return 4
    return 5


# ---------------------------------------------------------------------------
# Code generators
# ---------------------------------------------------------------------------

def gen_types_ts(spec: EntitySpec) -> str:
    has_relation = any(f.is_relation for f in spec.fields)
    ref_block = (
        """export interface EntityRef {
    id: number;
    code?: string | null;
    name?: string | null;
}

"""
        if has_relation
        else ""
    )

    entity_lines = [
        "    id: number;",
        "    code?: string | null;",
    ]
    payload_lines: List[str] = []

    for f in spec.fields:
        if f.name in BASE_ENTITY_FIELDS:
            continue
        ts_type = java_to_ts_type(f)
        opt = "" if not f.nullable and not f.is_relation else "?"
        null_suffix = " | null" if f.nullable or f.is_relation else ""
        entity_lines.append(f"    {f.name}{opt}: {ts_type}{null_suffix};")

        if f.is_relation:
            payload_lines.append(f"    {f.name}?: {{ id: number }} | null; // TODO: bổ sung chọn quan hệ")
        elif f.name not in SKIP_FORM_FIELDS:
            p_opt = "?" if f.nullable else ""
            payload_lines.append(f"    {f.name}{p_opt}: {ts_type}{null_suffix};")

    entity_lines.extend([
        "    active: boolean;",
        "    createdAt?: string | null;",
        "    createdBy?: string | null;",
        "    updatedAt?: string | null;",
        "    updatedBy?: string | null;",
    ])
    payload_lines.append("    active?: boolean;")

    search_fields = spec.filter_string_fields or ["code"]
    search_union = " | ".join(f'"{sf}"' for sf in search_fields)

    filter_query_lines = [
        "    page: number;",
        "    pageSize: number;",
        "    code?: string;",
        "    active?: boolean;",
    ]
    seen_q = {"page", "pageSize", "code", "active"}
    for sf in spec.filter_string_fields:
        if sf not in seen_q:
            filter_query_lines.append(f"    {sf}?: string;")
            seen_q.add(sf)
    for bf in spec.filter_bool_fields:
        if bf not in seen_q:
            filter_query_lines.append(f"    {bf}?: boolean;")
            seen_q.add(bf)

    return f"""{ref_block}export interface {spec.name} {{
{chr(10).join(entity_lines)}
}}

export interface {spec.name}Payload {{
{chr(10).join(payload_lines)}
}}

export type {spec.name}SearchField = {search_union};

export type {spec.name}ActiveFilter = "all" | "true" | "false";

export interface {spec.name}QueryParams {{
{chr(10).join(filter_query_lines)}
}}
"""


def gen_schema_ts(spec: EntitySpec) -> str:
    zod_lines: List[str] = []
    for f in spec.fields:
        if f.name in SKIP_FORM_FIELDS or f.is_relation:
            continue
        label = humanize_field(f.name)
        if f.java_type == "String":
            chain = "z.string().trim()"
            if not f.nullable:
                chain += f'.min(1, "Vui lòng nhập {label.lower()}")'
            if f.max_length:
                chain += f'.max({f.max_length}, "{label} tối đa {f.max_length} ký tự")'
            zod_lines.append(f"    {f.name}: {chain},")
        elif f.java_type in JAVA_INT_TYPES:
            chain = "z.number().int()"
            if not f.nullable:
                chain += f'.nonnegative("{label} không hợp lệ")'
            zod_lines.append(f"    {f.name}: {chain},")
        elif f.java_type in JAVA_FLOAT_TYPES:
            chain = "z.number()"
            if not f.nullable:
                chain += f'.nonnegative("{label} không hợp lệ")'
            zod_lines.append(f"    {f.name}: {chain},")
        elif f.java_type in JAVA_BOOL_TYPES:
            zod_lines.append(f"    {f.name}: z.boolean(),")
        elif f.java_type in JAVA_DATE_TYPES or f.java_type in JAVA_DATETIME_TYPES or f.java_type in JAVA_TIME_TYPES:
            chain = "z.string()"
            if not f.nullable:
                chain += f'.min(1, "Vui lòng chọn {label.lower()}")'
            zod_lines.append(f"    {f.name}: {chain},")
        else:
            zod_lines.append(f"    {f.name}: z.string().trim(),")

    zod_lines.append("    active: z.boolean(),")

    return f"""import {{ z }} from "zod";

export const {spec.camel}Schema = z.object({{
{chr(10).join(zod_lines)}
}});

export type {spec.name}FormValues = z.infer<typeof {spec.camel}Schema>;
"""


def gen_api_ts(spec: EntitySpec) -> str:
    return f"""import {{ cleanQueryParams, http }} from "@/lib/http";
import type {{ PageResult }} from "@/types/api.types";
import type {{
    {spec.name},
    {spec.name}Payload,
    {spec.name}QueryParams,
}} from "../types";

const BASE_PATH = "{spec.api_path}";

export const {spec.camel}Api = {{
    getAll: (params: {spec.name}QueryParams): Promise<PageResult<{spec.name}>> =>
        http.page<{spec.name}>(`${{BASE_PATH}}/getAll`, {{
            params: cleanQueryParams(params),
        }}),

    getById: (id: number): Promise<{spec.name}> =>
        http.get<{spec.name}>(`${{BASE_PATH}}/${{id}}`),

    create: (payload: {spec.name}Payload): Promise<{spec.name}> =>
        http.post<{spec.name}, {spec.name}Payload>(`${{BASE_PATH}}/create`, payload),

    update: (id: number, payload: {spec.name}Payload): Promise<{spec.name}> =>
        http.put<{spec.name}, {spec.name}Payload>(`${{BASE_PATH}}/${{id}}`, payload),

    delete: (id: number, soft = false): Promise<void> =>
        http.delete<void>(`${{BASE_PATH}}/${{id}}`, {{
            params: {{ soft }},
        }}),
}};
"""


def gen_queries_ts(spec: EntitySpec) -> str:
    return f"""import {{ useQuery }} from "@tanstack/react-query";
import type {{ {spec.name}QueryParams }} from "../types";
import {{ {spec.camel}Api }} from "./{spec.kebab}.api";

export const {spec.camel}Keys = {{
    all: ["{spec.kebab}s"] as const,
    lists: () => [...{spec.camel}Keys.all, "list"] as const,
    list: (params: {spec.name}QueryParams) =>
        [...{spec.camel}Keys.lists(), params] as const,
    details: () => [...{spec.camel}Keys.all, "detail"] as const,
    detail: (id: number) => [...{spec.camel}Keys.details(), id] as const,
}};

export function use{spec.plural_pascal}(params: {spec.name}QueryParams) {{
    return useQuery({{
        queryKey: {spec.camel}Keys.list(params),
        queryFn: () => {spec.camel}Api.getAll(params),
        placeholderData: (previousData) => previousData,
    }});
}}

export function use{spec.name}Detail(id: number | null) {{
    return useQuery({{
        queryKey: {spec.camel}Keys.detail(id ?? 0),
        queryFn: () => {spec.camel}Api.getById(id!),
        enabled: id !== null,
    }});
}}
"""


def gen_mutations_ts(spec: EntitySpec) -> str:
    return f"""import {{ useMutation, useQueryClient }} from "@tanstack/react-query";
import type {{ {spec.name}Payload }} from "../types";
import {{ {spec.camel}Api }} from "./{spec.kebab}.api";
import {{ {spec.camel}Keys }} from "./{spec.kebab}.queries";

export function useCreate{spec.name}() {{
    const queryClient = useQueryClient();

    return useMutation({{
        mutationFn: (payload: {spec.name}Payload) => {spec.camel}Api.create(payload),
        onSuccess: () => {{
            void queryClient.invalidateQueries({{ queryKey: {spec.camel}Keys.lists() }});
        }},
    }});
}}

export function useUpdate{spec.name}() {{
    const queryClient = useQueryClient();

    return useMutation({{
        mutationFn: ({{
            id,
            payload,
        }}: {{
            id: number;
            payload: {spec.name}Payload;
        }}) => {spec.camel}Api.update(id, payload),
        onSuccess: (_data, variables) => {{
            void queryClient.invalidateQueries({{ queryKey: {spec.camel}Keys.lists() }});
            void queryClient.invalidateQueries({{
                queryKey: {spec.camel}Keys.detail(variables.id),
            }});
        }},
    }});
}}

export function useDelete{spec.name}() {{
    const queryClient = useQueryClient();

    return useMutation({{
        mutationFn: ({{ id, soft = false }}: {{ id: number; soft?: boolean }}) =>
            {spec.camel}Api.delete(id, soft),
        onSuccess: (_data, variables) => {{
            void queryClient.invalidateQueries({{ queryKey: {spec.camel}Keys.lists() }});
            void queryClient.removeQueries({{
                queryKey: {spec.camel}Keys.detail(variables.id),
            }});
        }},
    }});
}}
"""


def gen_columns_tsx(spec: EntitySpec) -> str:
    candidates = [f for f in spec.fields if f.name not in BASE_ENTITY_FIELDS and f.name != "password" and f.name != "imageUrl"]
    candidates.sort(key=field_sort_priority)
    selected = candidates[:5]

    uses_currency = any(is_money_field(f.name) and f.java_type in JAVA_FLOAT_TYPES | JAVA_INT_TYPES for f in selected)
    format_imports = ["formatDate"] + (["formatCurrency"] if uses_currency else [])

    col_blocks = [
        """        columnHelper.accessor("id", {
            header: "ID",
            meta: { align: "left" },
        }),""",
        """        columnHelper.accessor("code", {
            header: "Mã",
            cell: ({ getValue }) => getValue() || "--",
            meta: { align: "left" },
        }),""",
    ]

    for f in selected:
        label = humanize_field(f.name)
        if f.is_relation:
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => {{
                const ref = getValue();
                return ref?.name || ref?.code || (ref?.id ? `#${{ref.id}}` : "--");
            }},
            meta: {{ align: "left" }},
        }}),"""
            )
        elif f.java_type in JAVA_BOOL_TYPES:
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => (
                <Badge variant={{getValue() ? "default" : "secondary"}}>
                    {{getValue() ? "Có" : "Không"}}
                </Badge>
            ),
            meta: {{ align: "center" }},
        }}),"""
            )
        elif f.java_type in JAVA_FLOAT_TYPES | JAVA_INT_TYPES and is_money_field(f.name):
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => formatCurrency(getValue()),
            meta: {{ align: "right" }},
        }}),"""
            )
        elif f.java_type in JAVA_DATE_TYPES | JAVA_DATETIME_TYPES:
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => formatDate(getValue()),
            meta: {{ align: "left" }},
        }}),"""
            )
        elif f.name in ("status", "type"):
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => (
                <Badge variant="outline">{{getValue() || "--"}}</Badge>
            ),
            meta: {{ align: "left" }},
        }}),"""
            )
        else:
            col_blocks.append(
                f"""        columnHelper.accessor("{f.name}", {{
            header: "{label}",
            cell: ({{ getValue }}) => {{
                const value = getValue();
                return value === null || value === undefined || value === ""
                    ? "--"
                    : String(value);
            }},
            meta: {{ align: "left" }},
        }}),"""
            )

    col_blocks.append(
        """        columnHelper.accessor("active", {
            header: "Trạng thái",
            cell: ({ getValue }) => {
                const isActive = getValue();
                return (
                    <Badge variant={isActive ? "default" : "secondary"}>
                        {isActive ? "Hoạt động" : "Đã khóa"}
                    </Badge>
                );
            },
            meta: { align: "center" },
        }),"""
    )
    col_blocks.append(
        """        columnHelper.accessor("createdAt", {
            header: "Ngày tạo",
            cell: ({ getValue }) => formatDate(getValue()),
            meta: { align: "left" },
        }),"""
    )

    col_blocks.append(
        f"""        columnHelper.display({{
            id: "actions",
            header: "Thao tác",
            meta: {{ align: "right" }},
            cell: ({{ row }}) => {{
                const item = row.original;

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={{
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        aria-label={{`Thao tác cho #${{item.id}}`}}
                                    />
                                }}
                            >
                                <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-36">
                                <DropdownMenuItem onClick={{() => onDetail(item)}}>
                                    <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Chi tiết</span>
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={{() => onEdit(item)}}>
                                    <Pencil className="mr-2 h-4 w-4 text-muted-foreground" />
                                    <span>Sửa</span>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    onClick={{() => onDelete(item)}}
                                    className="text-destructive focus:text-destructive"
                                >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    <span>Xóa</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            }},
        }}),"""
    )

    return f"""import {{ createColumnHelper }} from "@tanstack/react-table";
import {{ Eye, MoreHorizontal, Pencil, Trash2 }} from "lucide-react";

import {{ Badge }} from "@/components/ui/badge";
import {{ Button }} from "@/components/ui/button";
import {{
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
}} from "@/components/ui/dropdown-menu";
import type {{ DataTableFeatures }} from "@/components/ui/data-table";
import {{ {", ".join(format_imports)} }} from "@/lib/format";
import type {{ {spec.name} }} from "../types";

const columnHelper = createColumnHelper<DataTableFeatures, {spec.name}>();

export interface {spec.name}ColumnActions {{
    onDetail: (item: {spec.name}) => void;
    onEdit: (item: {spec.name}) => void;
    onDelete: (item: {spec.name}) => void;
}}

export function get{spec.name}Columns({{
    onDetail,
    onEdit,
    onDelete,
}}: {spec.name}ColumnActions) {{
    return columnHelper.columns([
{chr(10).join(col_blocks)}
    ]);
}}
"""


def gen_detail_config_ts(spec: EntitySpec) -> str:
    main_fields: List[str] = []
    for f in spec.fields:
        if f.name in BASE_ENTITY_FIELDS or f.name == "password":
            continue
        label = humanize_field(f.name)
        if f.is_relation:
            main_fields.append(
                f"""                {{
                    key: "{f.name}",
                    path: "{f.name}.name",
                    label: "{label}",
                    type: "badge",
                }},"""
            )
        else:
            dtype = field_display_type(f)
            type_line = f'\n                    type: "{dtype}",' if dtype != "text" else ""
            main_fields.append(
                f"""                {{
                    key: "{f.name}",
                    label: "{label}",{type_line}
                }},"""
            )

    if not main_fields:
        main_fields.append(
            """                {
                    key: "code",
                    label: "Mã",
                },"""
        )

    return f"""import type {{ EntityDetailConfig }} from "@/components/shared/entity-detail/entity-detail.types";
import type {{ {spec.name} }} from "../types";

export const {spec.camel}DetailConfig: EntityDetailConfig<{spec.name}> = {{
    title: "Chi tiết {spec.label_vi.lower()}",
    description: "Thông tin chi tiết bản ghi trong hệ thống.",
    sections: [
        {{
            title: "Thông tin chính",
            fields: [
{chr(10).join(main_fields)}
            ],
        }},
        {{
            title: "Thông tin hệ thống",
            fields: [
                {{
                    key: "id",
                    label: "ID",
                    type: "number",
                }},
                {{
                    key: "code",
                    label: "Mã",
                }},
                {{
                    key: "active",
                    label: "Trạng thái",
                    type: "boolean",
                }},
                {{
                    key: "createdAt",
                    label: "Ngày tạo",
                    type: "datetime",
                }},
                {{
                    key: "updatedAt",
                    label: "Ngày cập nhật",
                    type: "datetime",
                }},
            ],
        }},
    ],
}};
"""


def gen_table_tsx(spec: EntitySpec) -> str:
    return f"""import {{ useMemo }} from "react";

import {{ DataTable }} from "@/components/ui/data-table";
import type {{ PaginationMeta }} from "@/types/api.types";
import {{ get{spec.name}Columns }} from "../configs/columns";
import type {{ {spec.name} }} from "../types";

interface {spec.name}TableProps {{
    items: {spec.name}[];
    pagination: PaginationMeta;
    isLoading?: boolean;
    isFetching?: boolean;
    onPageChange: (page: number) => void;
    onPageSizeChange: (pageSize: number) => void;
    onDetail: (item: {spec.name}) => void;
    onEdit: (item: {spec.name}) => void;
    onDelete: (item: {spec.name}) => void;
}}

export function {spec.name}Table({{
    items,
    pagination,
    isLoading = false,
    isFetching = false,
    onPageChange,
    onPageSizeChange,
    onDetail,
    onEdit,
    onDelete,
}}: {spec.name}TableProps) {{
    const columns = useMemo(
        () =>
            get{spec.name}Columns({{
                onDetail,
                onEdit,
                onDelete,
            }}),
        [onDetail, onEdit, onDelete]
    );

    return (
        <DataTable
            columns={{columns}}
            data={{items}}
            pagination={{pagination}}
            isLoading={{isLoading}}
            isFetching={{isFetching}}
            getRowId={{(row) => String(row.id)}}
            onPageChange={{onPageChange}}
            onPageSizeChange={{onPageSizeChange}}
            emptyText="Không tìm thấy {spec.label_vi.lower()} phù hợp."
        />
    );
}}
"""


def gen_detail_dialog_tsx(spec: EntitySpec) -> str:
    return f"""import {{ EntityDetailDialog }} from "@/components/shared/entity-detail/entity-detail-dialog";
import {{ {spec.camel}DetailConfig }} from "../configs/{spec.kebab}-detail.config";
import {{ use{spec.name}Detail }} from "../services/{spec.kebab}.queries";

interface {spec.name}DetailDialogProps {{
    itemId: number | null;
    onClose: () => void;
}}

export function {spec.name}DetailDialog({{
    itemId,
    onClose,
}}: {spec.name}DetailDialogProps) {{
    const query = use{spec.name}Detail(itemId);

    return (
        <EntityDetailDialog
            open={{itemId !== null}}
            onClose={{onClose}}
            data={{query.data}}
            isLoading={{query.isLoading}}
            isError={{query.isError}}
            error={{query.error}}
            onRetry={{() => void query.refetch()}}
            config={{{spec.camel}DetailConfig}}
        />
    );
}}
"""


def gen_form_dialog_tsx(spec: EntitySpec) -> str:
    editable = [f for f in spec.fields if f.name not in SKIP_FORM_FIELDS and not f.is_relation]
    bool_fields = [f for f in editable if f.java_type in JAVA_BOOL_TYPES]

    default_vals: List[str] = []
    reset_vals: List[str] = []
    input_blocks: List[str] = []
    watch_blocks: List[str] = []

    for f in editable:
        label = humanize_field(f.name)
        fid = f"{spec.kebab}-{f.name}"
        if f.java_type in JAVA_BOOL_TYPES:
            default_vals.append(f"            {f.name}: false,")
            reset_vals.append(f"            {f.name}: Boolean(item?.{f.name}),")
            var_name = f"watch_{f.name}"
            watch_blocks.append(
                f'    const {var_name} = useWatch({{ control, name: "{f.name}", defaultValue: false }});'
            )
            input_blocks.append(
                f"""                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="{fid}"
                            checked={{{var_name}}}
                            disabled={{isPending}}
                            onCheckedChange={{(checked) =>
                                setValue("{f.name}", checked === true, {{
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }})
                            }}
                        />
                        <Label htmlFor="{fid}">{label}</Label>
                    </div>"""
            )
        elif f.java_type in JAVA_INT_TYPES | JAVA_FLOAT_TYPES:
            default_vals.append(f"            {f.name}: 0,")
            reset_vals.append(f"            {f.name}: item?.{f.name} ?? 0,")
            input_blocks.append(
                f"""                    <div className="space-y-2">
                        <Label htmlFor="{fid}">{label}</Label>
                        <Input
                            id="{fid}"
                            type="number"
                            disabled={{isPending}}
                            {{...register("{f.name}", {{ valueAsNumber: true }})}}
                        />
                        {{errors.{f.name} && (
                            <p className="text-xs text-destructive">
                                {{errors.{f.name}.message}}
                            </p>
                        )}}
                    </div>"""
            )
        elif f.java_type in JAVA_DATE_TYPES:
            default_vals.append(f'            {f.name}: "",')
            reset_vals.append(f'            {f.name}: item?.{f.name} ?? "",')
            input_blocks.append(
                f"""                    <div className="space-y-2">
                        <Label htmlFor="{fid}">{label}</Label>
                        <Input
                            id="{fid}"
                            type="date"
                            disabled={{isPending}}
                            {{...register("{f.name}")}}
                        />
                        {{errors.{f.name} && (
                            <p className="text-xs text-destructive">
                                {{errors.{f.name}.message}}
                            </p>
                        )}}
                    </div>"""
            )
        else:
            default_vals.append(f'            {f.name}: "",')
            reset_vals.append(f'            {f.name}: item?.{f.name} ?? "",')
            input_blocks.append(
                f"""                    <div className="space-y-2">
                        <Label htmlFor="{fid}">{label}</Label>
                        <Input
                            id="{fid}"
                            placeholder="Nhập {label.lower()}"
                            disabled={{isPending}}
                            {{...register("{f.name}")}}
                        />
                        {{errors.{f.name} && (
                            <p className="text-xs text-destructive">
                                {{errors.{f.name}.message}}
                            </p>
                        )}}
                    </div>"""
            )

    default_vals.append("            active: true,")
    reset_vals.append("            active: item?.active ?? true,")
    watch_blocks.append('    const isActive = useWatch({ control, name: "active", defaultValue: true });')
    input_blocks.append(
        f"""                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="{spec.kebab}-active"
                            checked={{isActive}}
                            disabled={{isPending}}
                            onCheckedChange={{(checked) =>
                                setValue("active", checked === true, {{
                                    shouldValidate: true,
                                    shouldDirty: true,
                                }})
                            }}
                        />
                        <Label htmlFor="{spec.kebab}-active">Đang hoạt động</Label>
                    </div>"""
    )

    rel_fields = [f for f in spec.fields if f.is_relation]
    rel_note = (
        f"\n    // TODO: Bổ sung chọn quan hệ cho: {', '.join(f.name for f in rel_fields)}\n"
        if rel_fields
        else ""
    )
    _ = bool_fields

    return f"""import {{ useEffect }} from "react";
import {{ useForm, useWatch }} from "react-hook-form";
import {{ zodResolver }} from "@hookform/resolvers/zod";
import {{ Loader2 }} from "lucide-react";
import {{ toast }} from "sonner";

import {{ Button }} from "@/components/ui/button";
import {{ Checkbox }} from "@/components/ui/checkbox";
import {{
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
}} from "@/components/ui/dialog";
import {{ Input }} from "@/components/ui/input";
import {{ Label }} from "@/components/ui/label";
import {{
    useCreate{spec.name},
    useUpdate{spec.name},
}} from "../services/{spec.kebab}.mutations";
import {{
    {spec.camel}Schema,
    type {spec.name}FormValues,
}} from "../services/{spec.kebab}.schema";
import type {{ {spec.name} }} from "../types";

interface {spec.name}FormDialogProps {{
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item?: {spec.name} | null;
}}

export function {spec.name}FormDialog({{
    open,
    onOpenChange,
    item,
}}: {spec.name}FormDialogProps) {{
    const isEdit = Boolean(item);{rel_note}
    const createMutation = useCreate{spec.name}();
    const updateMutation = useUpdate{spec.name}();
    const {{ reset: resetCreateMutation }} = createMutation;
    const {{ reset: resetUpdateMutation }} = updateMutation;

    const form = useForm<{spec.name}FormValues>({{
        resolver: zodResolver({spec.camel}Schema),
        defaultValues: {{
{chr(10).join(default_vals)}
        }},
    }});

    const {{
        control,
        register,
        handleSubmit,
        reset,
        setValue,
        formState: {{ errors }},
    }} = form;

{chr(10).join(watch_blocks)}

    useEffect(() => {{
        if (!open) {{
            resetCreateMutation();
            resetUpdateMutation();
            return;
        }}

        reset({{
{chr(10).join(reset_vals)}
        }});
    }}, [open, item, reset, resetCreateMutation, resetUpdateMutation]);

    const isPending = createMutation.isPending || updateMutation.isPending;
    const apiError = createMutation.error ?? updateMutation.error;

    async function onSubmit(values: {spec.name}FormValues) {{
        try {{
            if (isEdit && item) {{
                await updateMutation.mutateAsync({{
                    id: item.id,
                    payload: values,
                }});
                toast.success("Cập nhật {spec.label_vi.lower()} thành công");
            }} else {{
                await createMutation.mutateAsync(values);
                toast.success("Thêm {spec.label_vi.lower()} thành công");
            }}
            onOpenChange(false);
        }} catch {{
            // Lỗi được hiển thị từ mutation.error
        }}
    }}

    return (
        <Dialog
            open={{open}}
            onOpenChange={{(value) => {{
                if (!isPending) onOpenChange(value);
            }}}}
        >
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {{isEdit ? "Cập nhật {spec.label_vi.lower()}" : "Thêm {spec.label_vi.lower()}"}}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={{handleSubmit(onSubmit)}}
                    className="space-y-4"
                    noValidate
                >
{chr(10).join(input_blocks)}

                    {{apiError && (
                        <p
                            role="alert"
                            className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
                        >
                            {{apiError instanceof Error
                                ? apiError.message
                                : "Không thể lưu dữ liệu. Vui lòng thử lại."}}
                        </p>
                    )}}

                    <div className="flex justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={{() => onOpenChange(false)}}
                            disabled={{isPending}}
                        >
                            Hủy
                        </Button>
                        <Button type="submit" disabled={{isPending}}>
                            {{isPending && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}}
                            {{isPending
                                ? "Đang lưu..."
                                : isEdit
                                    ? "Cập nhật"
                                    : "Thêm mới"}}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}}
"""


def gen_delete_dialog_tsx(spec: EntitySpec) -> str:
    return f"""import {{ useEffect }} from "react";
import {{ Loader2 }} from "lucide-react";
import {{ toast }} from "sonner";

import {{
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
}} from "@/components/ui/alert-dialog";
import {{ useDelete{spec.name} }} from "../services/{spec.kebab}.mutations";
import type {{ {spec.name} }} from "../types";

interface {spec.name}DeleteDialogProps {{
    item: {spec.name} | null;
    onClose: () => void;
    onDeleted?: () => void;
}}

export function {spec.name}DeleteDialog({{
    item,
    onClose,
    onDeleted,
}}: {spec.name}DeleteDialogProps) {{
    const deleteMutation = useDelete{spec.name}();
    const {{ reset }} = deleteMutation;

    useEffect(() => {{
        if (!item) reset();
    }}, [item, reset]);

    async function handleDelete() {{
        if (!item) return;

        try {{
            await deleteMutation.mutateAsync({{ id: item.id, soft: false }});
            toast.success("Đã xóa {spec.label_vi.lower()}");
            onDeleted?.();
            onClose();
        }} catch {{
            // Giữ popup mở và hiển thị lỗi từ deleteMutation.error
        }}
    }}

    return (
        <AlertDialog
            open={{Boolean(item)}}
            onOpenChange={{(open) => {{
                if (!open && !deleteMutation.isPending) onClose();
            }}}}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Xóa {spec.label_vi.lower()}?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Bạn có chắc muốn xóa bản ghi{" "}
                        <strong>{{item?.code ?? `#${{item?.id}}`}}</strong>?
                        Bản ghi sẽ được chuyển sang trạng thái đã khóa.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {{deleteMutation.isError && (
                    <p role="alert" className="text-sm text-destructive">
                        {{deleteMutation.error instanceof Error
                            ? deleteMutation.error.message
                            : "Xóa thất bại. Vui lòng thử lại."}}
                    </p>
                )}}

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={{deleteMutation.isPending}}>
                        Hủy
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        disabled={{deleteMutation.isPending}}
                        onClick={{(event) => {{
                            event.preventDefault();
                            void handleDelete();
                        }}}}
                    >
                        {{deleteMutation.isPending && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}}
                        {{deleteMutation.isPending ? "Đang xóa..." : "Xóa"}}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}}
"""


def gen_page_tsx(spec: EntitySpec) -> str:
    search_fields = spec.filter_string_fields or ["code"]
    search_options_lines = [
        f'    {{ value: "{sf}", label: "{humanize_field(sf)}" }},'
        for sf in search_fields
    ]
    default_search_field = search_fields[0]

    return f"""import {{ useCallback, useMemo, useState }} from "react";
import {{ Plus }} from "lucide-react";

import {{ Button }} from "@/components/ui/button";
import {{
    DataTableToolbar,
    type ToolbarFilterConfig,
    type ToolbarOption,
}} from "@/components/ui/data-table";
import {{ useDebounce }} from "@/hooks/use-debounce";
import {{ DEFAULT_PAGINATION }} from "@/types/pagination.types";
import {{ {spec.name}DeleteDialog }} from "../components/{spec.kebab}-delete-dialog";
import {{ {spec.name}DetailDialog }} from "../components/{spec.kebab}-detail-dialog";
import {{ {spec.name}FormDialog }} from "../components/{spec.kebab}-form-dialog";
import {{ {spec.name}Table }} from "../components/{spec.kebab}-table";
import {{ use{spec.plural_pascal} }} from "../services/{spec.kebab}.queries";
import type {{
    {spec.name},
    {spec.name}ActiveFilter,
    {spec.name}QueryParams,
    {spec.name}SearchField,
}} from "../types";

const SEARCH_FIELDS: ToolbarOption[] = [
{chr(10).join(search_options_lines)}
];

const ACTIVE_OPTIONS: ToolbarOption[] = [
    {{ value: "true", label: "Hoạt động" }},
    {{ value: "false", label: "Đã khóa" }},
];

const DEFAULT_PAGE_SIZE = 10;

export default function {spec.name}Page() {{
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

    const [searchField, setSearchField] =
        useState<{spec.name}SearchField>("{default_search_field}");
    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] = useState<{spec.name}ActiveFilter>("all");

    const debouncedSearch = useDebounce(searchText, 350);

    const [formOpen, setFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<{spec.name} | null>(null);
    const [detailItemId, setDetailItemId] = useState<number | null>(null);
    const [deletingItem, setDeletingItem] = useState<{spec.name} | null>(null);

    const queryParams = useMemo<{spec.name}QueryParams>(() => {{
        const params: {spec.name}QueryParams = {{
            page,
            pageSize,
        }};

        const trimmed = debouncedSearch.trim();
        if (trimmed) {{
            params[searchField] = trimmed;
        }}

        if (activeFilter !== "all") {{
            params.active = activeFilter === "true";
        }}

        return params;
    }}, [page, pageSize, searchField, debouncedSearch, activeFilter]);

    const {{ data, isLoading, isFetching, isError, error, refetch }} =
        use{spec.plural_pascal}(queryParams);

    const items = data?.items ?? [];
    const pagination = data?.pagination ?? {{
        ...DEFAULT_PAGINATION,
        page,
        pageSize,
    }};

    const handleSearchFieldChange = useCallback((value: string) => {{
        setSearchField(value as {spec.name}SearchField);
        setPage(1);
    }}, []);

    const handleSearchChange = useCallback((value: string) => {{
        setSearchText(value);
        setPage(1);
    }}, []);

    const handleActiveFilterChange = useCallback((value: string) => {{
        setActiveFilter(value as {spec.name}ActiveFilter);
        setPage(1);
    }}, []);

    const handleResetFilters = useCallback(() => {{
        setSearchField("{default_search_field}");
        setSearchText("");
        setActiveFilter("all");
        setPage(1);
    }}, []);

    const toolbarFilters = useMemo<ToolbarFilterConfig[]>(
        () => [
            {{
                key: "active",
                allLabel: "Tất cả trạng thái",
                value: activeFilter,
                options: ACTIVE_OPTIONS,
                onChange: handleActiveFilterChange,
            }},
        ],
        [activeFilter, handleActiveFilterChange]
    );

    const handlePageChange = useCallback((nextPage: number) => {{
        setPage(nextPage);
    }}, []);

    const handlePageSizeChange = useCallback((nextPageSize: number) => {{
        setPageSize(nextPageSize);
        setPage(1);
    }}, []);

    const handleCreate = useCallback(() => {{
        setEditingItem(null);
        setFormOpen(true);
    }}, []);

    const handleEdit = useCallback((item: {spec.name}) => {{
        setEditingItem(item);
        setFormOpen(true);
    }}, []);

    const handleDetail = useCallback((item: {spec.name}) => {{
        setDetailItemId(item.id);
    }}, []);

    const handleDelete = useCallback((item: {spec.name}) => {{
        setDeletingItem(item);
    }}, []);

    const handleDeleted = useCallback(() => {{
        if (items.length === 1 && page > 1) {{
            setPage((prev) => Math.max(prev - 1, 1));
        }}
    }}, [items.length, page]);

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Quản lý {spec.label_vi.lower()}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Xem, tìm kiếm, thêm mới, cập nhật và xóa {spec.label_vi.lower()}.
                    </p>
                </div>

                <Button type="button" onClick={{handleCreate}}>
                    <Plus className="mr-2 h-4 w-4" />
                    Thêm {spec.label_vi.lower()}
                </Button>
            </div>

            <DataTableToolbar
                searchFields={{SEARCH_FIELDS}}
                searchField={{searchField}}
                onSearchFieldChange={{handleSearchFieldChange}}
                searchValue={{searchText}}
                onSearchChange={{handleSearchChange}}
                filters={{toolbarFilters}}
                onResetFilters={{handleResetFilters}}
            />

            {{isError ? (
                <div className="flex flex-col items-start gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-4">
                    <p className="text-sm text-destructive">
                        {{error instanceof Error
                            ? error.message
                            : "Không thể tải danh sách {spec.label_vi.lower()}."}}
                    </p>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={{() => void refetch()}}
                    >
                        Thử lại
                    </Button>
                </div>
            ) : (
                <{spec.name}Table
                    items={{items}}
                    pagination={{pagination}}
                    isLoading={{isLoading}}
                    isFetching={{isFetching}}
                    onPageChange={{handlePageChange}}
                    onPageSizeChange={{handlePageSizeChange}}
                    onDetail={{handleDetail}}
                    onEdit={{handleEdit}}
                    onDelete={{handleDelete}}
                />
            )}}

            <{spec.name}FormDialog
                open={{formOpen}}
                onOpenChange={{setFormOpen}}
                item={{editingItem}}
            />

            <{spec.name}DetailDialog
                itemId={{detailItemId}}
                onClose={{() => setDetailItemId(null)}}
            />

            <{spec.name}DeleteDialog
                item={{deletingItem}}
                onClose={{() => setDeletingItem(null)}}
                onDeleted={{handleDeleted}}
            />
        </div>
    );
}}
"""


def gen_index_ts(spec: EntitySpec) -> str:
    return f"""export {{ default as {spec.name}Page }} from "./pages/{spec.kebab}-page";
export {{ {spec.camel}Api }} from "./services/{spec.kebab}.api";
export {{
    {spec.camel}Keys,
    use{spec.plural_pascal},
    use{spec.name}Detail,
}} from "./services/{spec.kebab}.queries";
export {{
    useCreate{spec.name},
    useUpdate{spec.name},
    useDelete{spec.name},
}} from "./services/{spec.kebab}.mutations";
export type {{
    {spec.name},
    {spec.name}Payload,
    {spec.name}QueryParams,
    {spec.name}SearchField,
    {spec.name}ActiveFilter,
}} from "./types";
"""


# ---------------------------------------------------------------------------
# Route & Sidebar updaters (idempotent)
# ---------------------------------------------------------------------------

def update_route_paths(spec: EntitySpec, dry_run: bool) -> str:
    if not ROUTE_PATHS_FILE.exists():
        return "skipped (không tìm thấy route-paths.ts)"
    content = ROUTE_PATHS_FILE.read_text(encoding="utf-8")
    if re.search(rf'\b{re.escape(spec.route_const)}\s*:', content) or f'"{spec.route_path}"' in content:
        return "unchanged"

    new_entry = f'    {spec.route_const}: "{spec.route_path}",\n'
    updated = re.sub(r"(\}\s+as\s+const;)", new_entry + r"\1", content, count=1)
    if updated == content:
        return "skipped (không khớp pattern)"
    if not dry_run:
        ROUTE_PATHS_FILE.write_text(updated, encoding="utf-8")
    return f"added {spec.route_const}"


def update_router_index(spec: EntitySpec, dry_run: bool) -> str:
    if not ROUTER_INDEX_FILE.exists():
        return "skipped (không tìm thấy router/index.tsx)"
    content = ROUTER_INDEX_FILE.read_text(encoding="utf-8")
    import_line = f'import {spec.name}Page from "@/features/{spec.feature_dir_name}/pages/{spec.kebab}-page";'

    actions: List[str] = []
    updated = content

    if import_line not in updated:
        # Chèn ngay sau dòng import cuối cùng
        imports = list(re.finditer(r"^import .+?;\s*$", updated, flags=re.M))
        if imports:
            pos = imports[-1].end()
            updated = updated[:pos] + "\n" + import_line + updated[pos:]
            actions.append("import")

    # Nếu route đã có PlaceholderPage -> thay thế
    placeholder_pattern = re.compile(
        rf'(path:\s*"{re.escape(spec.route_path)}",\s*element:\s*)<PlaceholderPage\s*/>'
    )
    if placeholder_pattern.search(updated):
        updated = placeholder_pattern.sub(rf"\1<{spec.name}Page />", updated, count=1)
        actions.append("replaced PlaceholderPage")
    elif f'path: "{spec.route_path}"' not in updated:
        # Chèn vào cuối children của MainLayout (ngay trước dòng `],` đóng children MainLayout)
        marker = re.search(
            r'(element:\s*<MainLayout\s*/>,\s*children:\s*\[)(.*?)(\n\s*\],)',
            updated,
            flags=re.S,
        )
        if marker:
            route_block = f"""
                    {{
                        path: "{spec.route_path}",
                        element: <{spec.name}Page />,
                    }},"""
            insert_pos = marker.end(2)
            updated = updated[:insert_pos] + route_block + updated[insert_pos:]
            actions.append(f"added route {spec.route_path}")
        else:
            return "skipped (không tìm thấy MainLayout children)"

    if not actions:
        return "unchanged"
    if not dry_run:
        ROUTER_INDEX_FILE.write_text(updated, encoding="utf-8")
    return ", ".join(actions)


def update_sidebar(spec: EntitySpec, dry_run: bool) -> str:
    if not SIDEBAR_FILE.exists():
        return "skipped (không tìm thấy app-sidebar.tsx)"
    content = SIDEBAR_FILE.read_text(encoding="utf-8")
    if f'url: "{spec.route_path}"' in content:
        return "unchanged"

    updated = content
    # Đảm bảo icon Folder được import từ lucide-react
    lucide_match = re.search(r"import\s*\{([^}]*)\}\s*from\s*\"lucide-react\";", updated, flags=re.S)
    if lucide_match and not re.search(r"\bFolder\b", lucide_match.group(1)):
        inner = lucide_match.group(1).rstrip()
        if not inner.endswith(","):
            inner += ","
        replacement = f"import {{{inner}\n    Folder,\n}} from \"lucide-react\";"
        updated = updated[: lucide_match.start()] + replacement + updated[lucide_match.end() :]

    nav_match = re.search(r"(const\s+navigation\s*=\s*\[)(.*?)(\n\];)", updated, flags=re.S)
    if not nav_match:
        return "skipped (không tìm thấy navigation array)"

    entry = f'\n    {{ title: "{spec.label_vi}", url: "{spec.route_path}", icon: Folder }},'
    updated = updated[: nav_match.end(2)] + entry + updated[nav_match.end(2) :]
    if not dry_run:
        SIDEBAR_FILE.write_text(updated, encoding="utf-8")
    return f"added sidebar {spec.route_path}"


# ---------------------------------------------------------------------------
# Writer & CLI
# ---------------------------------------------------------------------------

def build_feature_files(spec: EntitySpec) -> Dict[Path, str]:
    base = FE_FEATURES_DIR / spec.feature_dir_name
    return {
        base / "types.ts": gen_types_ts(spec),
        base / "services" / f"{spec.kebab}.schema.ts": gen_schema_ts(spec),
        base / "services" / f"{spec.kebab}.api.ts": gen_api_ts(spec),
        base / "services" / f"{spec.kebab}.queries.ts": gen_queries_ts(spec),
        base / "services" / f"{spec.kebab}.mutations.ts": gen_mutations_ts(spec),
        base / "configs" / "columns.tsx": gen_columns_tsx(spec),
        base / "configs" / f"{spec.kebab}-detail.config.ts": gen_detail_config_ts(spec),
        base / "components" / f"{spec.kebab}-table.tsx": gen_table_tsx(spec),
        base / "components" / f"{spec.kebab}-detail-dialog.tsx": gen_detail_dialog_tsx(spec),
        base / "components" / f"{spec.kebab}-form-dialog.tsx": gen_form_dialog_tsx(spec),
        base / "components" / f"{spec.kebab}-delete-dialog.tsx": gen_delete_dialog_tsx(spec),
        base / "pages" / f"{spec.kebab}-page.tsx": gen_page_tsx(spec),
        base / "index.ts": gen_index_ts(spec),
    }


def generate_entity(
    spec: EntitySpec,
    *,
    force: bool = False,
    dry_run: bool = False,
    update_routes: bool = True,
    add_sidebar: bool = True,
) -> None:
    target_dir = FE_FEATURES_DIR / spec.feature_dir_name
    print(f"\n=== {spec.name} ({spec.label_vi}) -> src/features/{spec.feature_dir_name} ===")

    page_file = target_dir / "pages" / f"{spec.kebab}-page.tsx"
    generated_now = False

    if target_dir.exists() and not force:
        print("  [skip] Thư mục đã tồn tại (dùng --force để ghi đè)")
    else:
        files = build_feature_files(spec)
        generated_now = True
        for path, content in files.items():
            rel = path.relative_to(FE_DIR)
            if dry_run:
                print(f"  [dry-run] write {rel} ({len(content.splitlines())} dòng)")
            else:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(content, encoding="utf-8")
                print(f"  [write] {rel}")

    can_wire_route = generated_now or page_file.exists()
    if update_routes and can_wire_route:
        rp = update_route_paths(spec, dry_run)
        ri = update_router_index(spec, dry_run)
        print(f"  [route-paths] {rp}")
        print(f"  [router]      {ri}")
    elif update_routes:
        print(f"  [router]      skipped (chưa có {page_file.name})")

    if add_sidebar and can_wire_route:
        sb = update_sidebar(spec, dry_run)
        print(f"  [sidebar]     {sb}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Sinh feature FE + route từ BE Spring Boot theo mẫu features/user."
    )
    parser.add_argument(
        "entities",
        nargs="*",
        help="Tên entity cần sinh (ví dụ: Category Product). Không phân biệt hoa thường.",
    )
    parser.add_argument("--list", action="store_true", help="Liệt kê toàn bộ entity phát hiện từ BE.")
    parser.add_argument("--all", action="store_true", help="Sinh toàn bộ entity chưa có feature FE.")
    parser.add_argument("--force", action="store_true", help="Ghi đè nếu thư mục feature đã tồn tại.")
    parser.add_argument("--dry-run", action="store_true", help="Xem trước thay đổi, không ghi file.")
    parser.add_argument("--no-routes", action="store_true", help="Không cập nhật route-paths.ts và router/index.tsx.")
    parser.add_argument("--no-sidebar", action="store_true", help="Không thêm mục vào app-sidebar.tsx.")
    args = parser.parse_args()

    try:
        specs = discover_entities()
    except FileNotFoundError as exc:
        print(f"Lỗi: {exc}", file=sys.stderr)
        return 1

    if args.list or (not args.all and not args.entities):
        print(f"Phát hiện {len(specs)} CRUD entity từ BE:\n")
        print(f"{'Entity':<24} {'API':<26} {'Feature dir':<24} {'Trạng thái':<12} {'Fields'}")
        print("-" * 100)
        for s in specs:
            exists = (FE_FEATURES_DIR / s.feature_dir_name).exists()
            status = "đã có" if exists else "chưa có"
            print(f"{s.name:<24} {s.api_path:<26} {s.feature_dir_name:<24} {status:<12} {len(s.fields)}")
        if not args.list:
            print("\nVí dụ: python scripts/generate_feature.py Category Product --dry-run")
        return 0

    if args.all:
        selected = specs
    else:
        wanted = {e.lower().replace("-", "").replace("_", "") for e in args.entities}
        selected = [
            s
            for s in specs
            if s.name.lower() in wanted
            or s.feature_dir_name.replace("-", "") in wanted
            or s.api_path.strip("/").lower().replace("-", "") in wanted
        ]
        if not selected:
            print("Không tìm thấy entity khớp:", ", ".join(args.entities), file=sys.stderr)
            return 1

    for spec in selected:
        generate_entity(
            spec,
            force=args.force,
            dry_run=args.dry_run,
            update_routes=not args.no_routes,
            add_sidebar=not args.no_sidebar,
        )

    print("\nHoàn tất!")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
