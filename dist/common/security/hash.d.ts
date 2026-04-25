export declare function hashOperation({ plainText, rounds }: {
    plainText: string;
    rounds?: number;
}): Promise<string>;
export declare function compareOperation({ plainValue, hashedValue }: {
    plainValue: string;
    hashedValue: string;
}): Promise<boolean>;
//# sourceMappingURL=hash.d.ts.map