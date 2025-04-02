export function wait(time: number) {
    return new Promise(function (resolve) {
        setTimeout(resolve, time)
    })
}

export function arrayUnique<T>(array: T[], uniqueBy: string) {
    return [...new Map(array.filter(Boolean).map((item: any) => [item[uniqueBy], item])).values()]
}
