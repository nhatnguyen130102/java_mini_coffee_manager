export { default as SysFilePage } from "./pages/sys-file-page";
export { sysFileApi } from "./services/sys-file.api";
export {
    sysFileKeys,
    useIdxSysFileName,
    useSysFileDetail,
} from "./services/sys-file.queries";
export {
    useCreateSysFile,
    useUpdateSysFile,
    useDeleteSysFile,
} from "./services/sys-file.mutations";
export type {
    SysFile,
    SysFilePayload,
    SysFileQueryParams,
    SysFileSearchField,
    SysFileActiveFilter,
} from "./types";
