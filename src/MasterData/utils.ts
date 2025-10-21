interface ConfigItem {
    id: string;
    label: string;
    enabled: boolean;
    font: string;
    size: string;
    style: string;
};

export function findConfigItemById(configItems: ConfigItem[], targetId: string): ConfigItem | undefined {
    return configItems.find(item => item.id === targetId);
};