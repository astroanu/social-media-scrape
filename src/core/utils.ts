export function wait(time: number) {
    return new Promise(function (resolve) {
        setTimeout(resolve, time)
    })
}

export function arrayUnique<T>(array: T[], uniqueBy: string) {
    return [...new Map(array.filter(Boolean).map((item: any) => [item[uniqueBy], item])).values()]
}

export function getCliArg<T>(arg: string): T | null {
    const passedArgs: { [key: string]: string } = {}

    const flatterned = process.argv
        .map((item) => {
            return item.split('=')
        })
        .flat()

    flatterned.forEach((item, index) => {
        if (flatterned[index].startsWith('--')) {
            passedArgs[item.replace('--', '')] = flatterned[index + 1]
        }
        return
    })

    return (passedArgs[arg] as T) ?? null
}
